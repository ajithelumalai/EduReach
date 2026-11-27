import os
from pathlib import Path
from google import genai
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

def knowledge_context(question):
    kb = Path(__file__).resolve().parent.parent / 'knowledge_base' / 'edureach-knowledge.txt'
    if not kb.exists(): return ''
    text = kb.read_text(encoding='utf-8')
    chunks = [p.strip() for p in text.split('\n\n') if p.strip()]
    terms = {w.lower() for w in question.split() if len(w) > 3}
    ranked = sorted(chunks, key=lambda p: sum(w in p.lower() for w in terms), reverse=True)
    return '\n\n'.join(ranked[:4])

@api_view(['POST'])
@permission_classes([AllowAny])
def message(request):
    question=(request.data.get('message') or '').strip()
    if not question: return Response({'success':False,'message':'Message is required.'},status=400)
    api_key=os.getenv('GOOGLE_API_KEY')
    context=knowledge_context(question)
    if not api_key:
        answer = context[:1800] if context else "I don't have that information right now. Click Talk to Us to speak with a counselor."
    else:
        try:
            client=genai.Client(api_key=api_key)
            prompt=("You are EduReach Bot, a helpful AI counselor for EduReach College, Hyderabad. "
                    "Answer only using the context below. If it does not contain the answer, say: "
                    "'I don't have that information right now. Click Talk to Us to speak with a counselor.'\n\n"
                    f"Context:\n{context}\n\nStudent question: {question}")
            result=client.models.generate_content(model='gemini-2.5-flash',contents=prompt)
            answer=result.text or "I couldn't generate a response. Please try again."
        except Exception:
            answer="I'm having trouble right now. Please try again or click 'Talk to Us'."
    return Response({'success':True,'data':{'message':answer}})
