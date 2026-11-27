from django.contrib.auth import authenticate
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from .models import User
from .serializers import UserSerializer

def auth_payload(user):
    token=str(RefreshToken.for_user(user).access_token)
    return {'token':token,'user':{'id':user.id,'name':user.first_name or user.username,'email':user.email,'phone':user.phone}}

@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    name=request.data.get('name','').strip()
    email=request.data.get('email','').strip().lower()
    password=request.data.get('password','')
    phone=request.data.get('phone','')
    if not name or not email or not password:
        return Response({'success':False,'message':'Name, email, and password are required.'},status=400)
    if len(password)<6:
        return Response({'success':False,'message':'Password must be at least 6 characters.'},status=400)
    if User.objects.filter(email=email).exists():
        return Response({'success':False,'message':'An account with this email already exists.'},status=409)
    user=User.objects.create_user(username=email,email=email,password=password,first_name=name,phone=phone or None)
    return Response({'success':True,'message':'Account created successfully.','data':auth_payload(user)},status=201)

@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    email=request.data.get('email','').strip().lower()
    password=request.data.get('password','')
    user=User.objects.filter(email=email).first()
    if not user or not user.check_password(password):
        return Response({'success':False,'message':'Invalid email or password.'},status=401)
    return Response({'success':True,'message':'Login successful.','data':auth_payload(user)})

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def me(request):
    u=request.user
    return Response({'success':True,'data':{'user':{'id':u.id,'name':u.first_name or u.username,'email':u.email,'phone':u.phone,'created_at':u.date_joined}}})
