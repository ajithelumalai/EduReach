from django.contrib import admin
from django.urls import path
from accounts.views import register, login, me
from chat.views import message
from integrations.views import start_call
urlpatterns = [
 path('admin/', admin.site.urls),
 path('api/auth/register', register),
 path('api/auth/login', login),
 path('api/auth/me', me),
 path('api/chat/message', message),
 path('api/vapi/call', start_call),
]
