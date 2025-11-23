from django.shortcuts import render
from rest_framework.response import Response
from rest_framework import status
from api.models import User, UserToken, Booking, Room, Payment
from .serializer import (
    RegisterUserSerializer,
    RoomAvailabilitySerializer,
    RoomBookingSerializer,
    UserDashboardSerializer,
    PasswordResetSerializer,
    EmailResetSerializer
)
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken
from datetime import datetime




# ---------------- STUDENT REGISTRATION ----------------
class StudentRegistrationView(APIView):
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = RegisterUserSerializer(data=request.data)
        print(request.data)
        if serializer.is_valid():
            user = serializer.save()
            refresh = RefreshToken.for_user(user)
            return Response({
                'message': "User registration successfully done",
                'user': serializer.data,
                "refresh": str(refresh),
                "access": str(refresh.access_token),
            }, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ---------------- AVAILABLE ROOMS ----------------
class AvailableSeatView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        check_in = request.query_params.get("check_in")
        check_out = request.query_params.get("check_out")

        if not check_in or not check_out:
            return Response({"error": "Please provide check_in and check_out"}, status=400)

        try:
            check_in_date = datetime.strptime(check_in, "%Y-%m-%d").date()
            check_out_date = datetime.strptime(check_out, "%Y-%m-%d").date()
        except ValueError:
            return Response({"error": "Invalid date format. Use YYYY-MM-DD"}, status=400)

        available_rooms = [
            room for room in Room.objects.all()
            if room.is_available_between(check_in_date, check_out_date)
        ]

        serializer = RoomAvailabilitySerializer(
            available_rooms,
            many=True,
            context={'request': request}
        )
        return Response(serializer.data)


# ---------------- ROOM BOOKING ----------------
class RoomBookingView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = RoomBookingSerializer(data=request.data, context={"request": request})
        if serializer.is_valid():
            booking = serializer.save()
            return Response({
                "message": "Booking created, waiting for payment confirmation",
                "booking_id": booking.id,
                'room': booking.room.room_number,
                'check_in': booking.check_in,
                'check_out': booking.check_out,
                'payment_status': booking.payment.status,
            }, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ---------------- USER DASHBOARD ----------------
class UserDashboardView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user        
        serializer = UserDashboardSerializer(user)
        return Response(serializer.data)




class PasswordResetView(APIView):
    permission_classes=[AllowAny]
 
    def put(self,request):
        serializer=PasswordResetSerializer(data=request.data)
        if serializer.is_valid():
            email=serializer.validated_data['email']
            password=serializer.validated_data['password']
            try:
                user=User.objects.get(email=email)
                user.set_password(password)
                user.save()
                return Response({"message":"Password Change successfull"},status=status.HTTP_200_OK)

            except User.DoesNotExist:
                return Response({'error':"Something Went Wrong"},status=status.HTTP_404_NOT_FOUND)
        return Response(serializer.errors,status=status.HTTP_404_NOT_FOUND)


class EmailResetView(APIView):
    permission_classes=[IsAuthenticated]


    def put(self, request):
        serializer = EmailResetSerializer(data=request.data)
        if serializer.is_valid():
            new_email = serializer.validated_data['email']
            
            user = request.user  # You already have the authenticated user
            user.email = new_email
            user.save()

            return Response({"message": "Email changed successfully."}, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)



            
        
