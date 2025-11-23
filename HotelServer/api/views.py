from django.shortcuts import render
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from rest_framework_simplejwt.serializers import TokenRefreshSerializer
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.views import APIView

from .models import UserToken
from .serializers import CustomTokenObtainPairSerializer, LoginSerializer
 

# Create token: save token in DB
class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = serializer.user
        data = serializer.validated_data

        # Ensure tokens are strings
        refresh = str(data.get("refresh"))
        access = str(data.get("access"))

        UserToken.objects.update_or_create(
            user=user,
            defaults={
            "refresh": str(refresh),
            "access": str(access)
    }
)
        return Response(data, status=status.HTTP_200_OK)


# Refresh token: update access token in DB
class CustomTokenRefreshView(TokenRefreshView):
    serializer_class = TokenRefreshSerializer

    def post(self, request, *args, **kwargs):
        response = super().post(request, *args, **kwargs)

        if response.status_code == 200:
            refresh = request.data.get("refresh")
            access = response.data.get("access")  # access comes from response, not request

            try:
                token_obj = UserToken.objects.get(refresh=refresh)
                token_obj.access = access
                token_obj.save()
            except UserToken.DoesNotExist:
                pass

        return response

 
# Custom login endpoint
class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            return Response(serializer.validated_data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# Create your views here.
