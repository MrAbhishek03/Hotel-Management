from rest_framework import serializers
from api.models import User, Room, Payment, Booking
from django.core.validators import RegexValidator
from datetime import datetime
from django.db import transaction


# ---------------- USER REGISTER ----------------
class RegisterUserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)  # e.g. Password@123
    adhar = serializers.CharField(
        validators=[
            RegexValidator(r'^\d{12}$', 'Adhar must be exactly 12 digits')
        ]
    )

    class Meta:
        model = User
        fields = ['email', 'name', 'adhar', 'password']
        extra_kwargs = {
            'email': {'required': True, 'allow_blank': False},
            'adhar': {'required': True, 'allow_blank': False},
        }

    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Email already exists")
        return value

    def validate_adhar(self, value):
        if User.objects.filter(adhar=value).exists():
            raise serializers.ValidationError("Adhar already exists")
        return value

    def create(self, validated_data):
        password = validated_data.pop('password')
        user = User(**validated_data)
        user.set_password(password)
        user.save()
        return user


# ---------------- ROOM AVAILABILITY ----------------
class RoomAvailabilitySerializer(serializers.ModelSerializer):
    available = serializers.SerializerMethodField()

    class Meta:
        model = Room
        fields = ['id', 'room_number', 'available']

    def get_available(self, obj):
        request = self.context.get("request")
        check_in = request.query_params.get("check_in")
        check_out = request.query_params.get("check_out")

        if check_in and check_out:
            try:
                check_in_date = datetime.strptime(check_in, "%Y-%m-%d").date()
                check_out_date = datetime.strptime(check_out, "%Y-%m-%d").date()
            except ValueError:
                return False

            return obj.is_available_between(check_in_date, check_out_date)
        return False


# ---------------- ROOM BOOKING ----------------
class RoomBookingSerializer(serializers.Serializer):
    room_id = serializers.IntegerField(required=False)
    check_in = serializers.DateField()
    check_out = serializers.DateField()
    number_of_guests = serializers.IntegerField(required=False, default=1)
    amount = serializers.DecimalField(max_digits=10, decimal_places=2)
    method = serializers.ChoiceField(choices=Payment.PAYMENT_METHOD)

    def validate(self, data):
        check_in = data["check_in"]
        check_out = data["check_out"]

        # validate duration
        duration = (check_out - check_in).days + 1
        if duration < 1:
            raise serializers.ValidationError("Booking must be at least 1 day")
        if duration > 30:
            raise serializers.ValidationError("Booking cannot exceed 30 days (1 Month)")

        room_id = data.get("room_id")
        if room_id:
            try:
                room = Room.objects.get(id=room_id)
            except Room.DoesNotExist:
                raise serializers.ValidationError("Selected Room does not exist.")

            if not room.is_available_between(check_in, check_out):
                raise serializers.ValidationError("Selected Room is not available for these dates")

            data['room'] = room
        else:
            available_room = None
            for room in Room.objects.all():
                if room.is_available_between(check_in, check_out):
                    available_room = room
                    break
            if not available_room:
                raise serializers.ValidationError("No Rooms available for the selected dates")

            data["room"] = available_room

        return data

    def create(self, validated_data):
        request = self.context['request']
        user = User.objects.get(id=request.user.id)
        room = validated_data['room']
        amount = validated_data.get("amount")
        method = validated_data.get("method")

        with transaction.atomic():
            booking = Booking.objects.create(
                user=user,
                room=room,
                check_in=validated_data['check_in'],
                check_out=validated_data['check_out'],
                number_of_guests=validated_data['number_of_guests'],
            )
            Payment.objects.create(
                booking=booking,
                amount=amount,
                method=method,
                status="pending"
            )
        return booking


# ---------------- USER DASHBOARD ----------------
class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = ['id', 'amount', 'method', 'status', "transaction_date"]


class RoomBookingDetailSerializer(serializers.ModelSerializer):
    payment = PaymentSerializer(read_only=True)

    class Meta:
        model = Booking
        fields = ['id', 'room', 'check_in', 'check_out', "number_of_guests",'status', 'payment']


class UserDashboardSerializer(serializers.ModelSerializer):
    booking = RoomBookingDetailSerializer(many=True, read_only=True)

    class Meta:
        model = User
        fields = ['id', 'name', 'email', 'adhar', 'role', 'booking']





class PasswordResetSerializer(serializers.Serializer):
    password = serializers.CharField(write_only=True, min_length=8)
    email=serializers.EmailField()

    def validate_email(self, value):
        if not User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Something went wrong")
        return value

    def validate_email(self,value):
        if len(value)<8:
            raise serializers.ValidationError("Password should be 8 charactor")        
        return value

class EmailResetSerializer(serializers.Serializer):
    email=serializers.EmailField()
    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("email already exist")
        return value