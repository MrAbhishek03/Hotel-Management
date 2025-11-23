from django.urls import path
from Adminapi import views

urlpatterns = [
    path('users/', views.UsersView.as_view(), name='users'),
    path('users/<int:pk>', views.UsersView.as_view(), name='users'),
    path('booking/<int:pk>', views.BookintStatusView.as_view(), name='booking-status'),
    path('payment/<int:pk>', views.PaymentStatusView.as_view(), name='payment-status'),

]



# http GET http://127.0.0.1:8000/adminuser/users/ "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzU5Nzg2NDIzLCJpYXQiOjE3NTk3MDAwMjQsImp0aSI6ImVhZTFhMmM5MjNjODQxMjdiZDVkMDgxN2VhNGZkODZmIiwidXNlcl9pZCI6IjMifQ.oONXPbgFa2qeUkGvJldsm2U07DDLJTz0hY6UV2MKSIA"
# http GET http://127.0.0.1:8000/adminuser/users/2
# http PUT http://127.0.0.1:8000/adminuser/booking/5 status='confirmed'
# http PUT http://127.0.0.1:8000/adminuser/payment/1 status='Success'