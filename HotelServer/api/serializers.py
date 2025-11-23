from rest_framework_simplejwt.serializers import TokenObtainSerializer,TokenObtainPairSerializer
from rest_framework import serializers
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken

from .models import User, UserToken


class CustomTokenObtainPairSerializer(TokenObtainSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token['email'] = user.email
        token['role'] = (
            'superuser' if user.is_superuser else
            'admin' if user.is_staff else
            'user'
        )
        return token 


    def validate(self, attrs):
        data = super().validate(attrs)
        # add extra user info in response
        data['user'] = {
            "id": self.user.id,
            "name": self.user.name,
            "adhar": self.user.adhar,
            "email": self.user.email,
            "role": (
                'superuser' if self.user.is_superuser else
                'admin' if self.user.is_staff else
                'user'
            )
        }
        return data




class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate(self, attrs):
        email = attrs.get('email')
        password = attrs.get('password')

        user = authenticate(email=email, password=password)
        if not user:
            raise serializers.ValidationError("Invalid credentials")

        if not user.is_active:
            raise serializers.ValidationError("User account is disabled")

        refresh = RefreshToken.for_user(user)

        # store or update tokens in DB
        UserToken.objects.update_or_create(
            user=user,
            defaults={
                "refresh": str(refresh),
                "access": str(refresh.access_token)
            }
        )

        return {
            "message": "User logged in successfully",
            "refresh": str(refresh),
            "access": str(refresh.access_token),
            "user": {
                "id": user.id,
                "name": user.name,
                "email": user.email,
                "adhar": user.adhar,
                "role": user.role,
            }
        }
