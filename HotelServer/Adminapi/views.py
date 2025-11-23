from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from Adminapi.serializers import UsersSerializer, BookingUpdateSerializer,PaymentStatusUpdateSerializer
from Userapi.serializer import UserDashboardSerializer
from rest_framework import status
from api.models import User, UserToken, Booking, Room, Payment
from rest_framework.permissions import AllowAny, IsAuthenticated,IsAdminUser
from django.shortcuts import get_object_or_404
# Create your views here.


class UsersView(APIView):
    permission_classes = [IsAdminUser]
    
    def get(self, request,pk=None,format=None):
        
        if pk is not None:
            user = get_object_or_404(User, pk=pk)
            print(user)
            serializer = UserDashboardSerializer(user)
            return Response(serializer.data)

        user=User.objects.filter(role="user")
        
        serializer=UsersSerializer(user,many=True)
        return Response(serializer.data,status=status.HTTP_200_OK)
    
class BookintStatusView(APIView):
    permission_classes = [IsAdminUser]
    def put(self,request,pk=None):
        if pk is not None and Booking.objects.filter(id=pk).exists():
            serializer=BookingUpdateSerializer(data=request.data)
            if serializer.is_valid():
                booking=Booking.objects.get(id=pk)
                booking.status=serializer.validated_data.get('status')
                booking.save()
                return Response({"msg":"Booking status updated"},status=status.HTTP_200_OK)
        return Response({"error":"Booking not found"},status=status.HTTP_404_NOT_FOUND) 
            

class PaymentStatusView(APIView):
    permission_classes = [IsAdminUser]
    def put(self,request,pk=None):
        if pk is not None and Payment.objects.filter(id=pk).exists():
            serializer=PaymentStatusUpdateSerializer(data=request.data)
            if serializer.is_valid():
                payment=Payment.objects.get(id=pk)
                payment.status=serializer.validated_data.get('status')
                payment.save()
                return Response({"msg":"Payment status updated"},status=status.HTTP_200_OK)
        return Response({"error":"Payment not found"},status=status.HTTP_404_NOT_FOUND)
            


