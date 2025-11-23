
from django.contrib import admin
from django.urls import path,include
from rest_framework_simplejwt.views import TokenVerifyView

from api.views import (
    CustomTokenObtainPairView,
    CustomTokenRefreshView,
    LoginView,
)

urlpatterns = [
    path("admin/", admin.site.urls),
    path("user/",include('Userapi.urls')),
    path("adminuser/",include('Adminapi.urls')),

    # Custom login
    path("user/login/", LoginView.as_view(), name="user_login"),

    # Include other user-related APIs
    # path("user/", include("Userapi.urls")),

    # JWT endpoints
    path("api/token/", CustomTokenObtainPairView.as_view(), name="token_obtain_view"),
    path("api/token/verify/", TokenVerifyView.as_view(), name="token_verify_view"),
    path("api/token/refresh/", CustomTokenRefreshView.as_view(), name="token_refresh_view"),
]

# login
# http POST http://127.0.0.1:8000/user/login/ email="abhi@test.com" password="abhi"

# Obtain tokens
# http POST http://127.0.0.1:8000/api/token/ email: 'abhi@test.com', password: 'abhi'
# Refresh token
# POST http://127.0.0.1:8000/api/token/refresh/  email: 'ram@test.com', password: 'Password@123'
# Verify token
# POST http://127.0.0.1:8000/api/token/verify/
# Custom login
# POST http://127.0.0.1:8000/user/login/ email: 'ram@test.com', password: 'Password@123'
