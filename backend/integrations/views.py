import os, requests
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def start_call(request):
    phone=(request.data.get('phoneNumber') or '').strip()
    course=request.data.get('preferredCourse') or 'our programs'
    if len(phone)<10:
        return Response({'success':False,'message':'Valid phone number is required.'},status=400)
    key=os.getenv('VAPI_API_KEY'); assistant=os.getenv('VAPI_ASSISTANT_ID'); phone_id=os.getenv('VAPI_PHONE_NUMBER_ID')
    if not all([key,assistant,phone_id]):
        return Response({'success':False,'message':'Calling service is not configured on the server.'},status=503)
    formatted=phone if phone.startswith('+') else '+91'+phone.lstrip('0')
    payload={'assistantId':assistant,'assistantOverrides':{'firstMessage':f"Hi {request.user.first_name or request.user.username}, this is Ava from EduReach College. I'm calling to help you with information about {course}. Do you have a quick moment?"},'phoneNumberId':phone_id,'customer':{'number':formatted,'name':request.user.first_name or request.user.username}}
    try:
        r=requests.post('https://api.vapi.ai/call',json=payload,headers={'Authorization':f'Bearer {key}'},timeout=20)
        data=r.json()
        if not r.ok: return Response({'success':False,'message':'Call provider rejected the request.'},status=502)
        return Response({'success':True,'message':'Call initiated. You will receive a call shortly.','data':{'callId':data.get('id'),'status':data.get('status')}})
    except requests.RequestException:
        return Response({'success':False,'message':'Could not contact the calling service.'},status=502)
