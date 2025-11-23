from django.urls import path
from .views import (
    StudentRegistrationView,
    AvailableSeatView,
    RoomBookingView,
    UserDashboardView,
    EmailResetView,
    PasswordResetView
)

urlpatterns = [
    path('register/', StudentRegistrationView.as_view(), name="student_register"),
    path('roomavailable/', AvailableSeatView.as_view(), name="room_available"),
    path('roombooking/', RoomBookingView.as_view(), name="room_booking"),
    path('userdashboard/', UserDashboardView.as_view(), name="user_dashboard"),

    path('passwordreset/', PasswordResetView.as_view(), name="Password_Reset"),
    path('emailreset/', EmailResetView.as_view(), name="Email_ResetView"),

]



# login
# http POST http://127.0.0.1:8000/user/register/ name="Shiva" adhar='321654987123' email="shiva@test.com" password="Password@123"
# roombooking
# http POST http://127.0.0.1:8000/user/roombooking/ "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzU5Mzc5NTE4LCJpYXQiOjE3NTkzNzkyMTgsImp0aSI6ImUyOWQ0YThkNWJiZDRmYTdiNmVlYWYzMmE1MzI4MTk5IiwidXNlcl9pZCI6IjIifQ.FkjgKjZwB-oL-jMymbrrBHzhkixoZnpPNdEf21pf-pE" check_in='2025-10-1' check_out='2025-10-10' amount=8991 number_of_guests='2' method='upi'
# roombooking
# http GET http://127.0.0.1:8000/user/userdashboard/ "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzU5Njg2MDQ5LCJpYXQiOjE3NTk1OTk2NTAsImp0aSI6ImU4MmVlZDU0ZDc3OTRiZmNiNGU4YTViZjY4OWI4MTdhIiwidXNlcl9pZCI6IjIifQ.SvrEIM7LPPKLkiyAfgEGYBZNvh9rzdTwQUlHjMILatM"

# http PUT http://127.0.0.1:8000/user/emailreset/ "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzU5Njg2MDQ5LCJpYXQiOjE3NTk1OTk2NTAsImp0aSI6ImU4MmVlZDU0ZDc3OTRiZmNiNGU4YTViZjY4OWI4MTdhIiwidXNlcl9pZCI6IjIifQ.SvrEIM7LPPKLkiyAfgEGYBZNvh9rzdTwQUlHjMILatM" email='ram520@test.com'
# http PUT http://127.0.0.1:8000/user/passwordreset/ email='ram520@test.com' password="Password@9090"