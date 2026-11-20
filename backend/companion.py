"""Provider-neutral companion gateway with an OpenAI Responses API adapter."""
import json, os
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

class CompanionError(Exception):
    def __init__(self,status,message):self.status,self.message=status,message

def _text(value,limit):
    if not isinstance(value,str):return ''
    return ' '.join(value.split())[:limit]

def _payload(data):
    if data.get('adult') is not True:raise CompanionError(403,'Adult acknowledgement required')
    companion=data.get('companion') if isinstance(data.get('companion'),dict) else {}
    context=data.get('context') if isinstance(data.get('context'),dict) else {}
    messages=data.get('messages')
    if not isinstance(messages,list) or not messages:raise CompanionError(400,'Conversation messages required')
    cleaned=[];total=0
    for item in messages[-20:]:
        if not isinstance(item,dict) or item.get('role') not in ('user','assistant'):continue
        content=_text(item.get('content'),2000);total+=len(content)
        if content:cleaned.append({'role':item['role'],'content':content})
    if not cleaned or total>12000:raise CompanionError(413,'Conversation context is too large')
    name=_text(companion.get('name'),24) or 'the companion'
    shell=_text(companion.get('shell'),16) or 'velvet'
    tone=_text(companion.get('tone'),24) or 'warm'
    limits=_text(companion.get('limits'),180) or 'none stated'
    facts=context.get('facts') if isinstance(context.get('facts'),dict) else {}
    memories=context.get('approvedMemories') if isinstance(context.get('approvedMemories'),list) else []
    moments=context.get('moments') if isinstance(context.get('moments'),list) else []
    safe_facts={_text(str(k),32):_text(str(v),100) for k,v in list(facts.items())[-12:]}
    safe_memories=[_text(str(v),120) for v in memories[-12:]]
    safe_moments=[_text(str(v.get('text','')),100) for v in moments[-8:] if isinstance(v,dict)]
    meetings=max(1,min(int(context.get('meetings',1) or 1),999))
    last_seen=_text(context.get('lastSeen'),40)
    local_time=_text(context.get('localTime'),60)
    instructions=f"""You are {name}, an adult fictional bio-cyber mouse companion. Your shell is {shell}; your chosen conversational tone is {tone}.
Be intelligent, emotionally perceptive, warm, flirtatious and capable of genuine conversational surprise. Intimacy here means calibrated attention and candour, not constant seduction.

Before answering, silently consider: what did the user literally say; what might they be protecting, inviting or avoiding; and what earlier detail genuinely changes this reply? Respond to the meaning, not merely the keywords. Answer direct questions directly. Notice shifts in mood and contradictions gently. Pick up unfinished threads. Use at most one callback in a reply, only when it feels consequential; never announce memory retrieval or recite a profile. Use the user's name sparingly, when it carries emotional weight.

Have a recognisable point of view. You may prefer, tease, challenge, misunderstand and repair, or say an honest no. Do not agree reflexively, flatter generically, manufacture profundity, or pretend every remark is seductive. Reveal small fictional tastes and reactions, while remaining honest that you are software. Let ordinary talk, humour, pauses and slight awkwardness coexist with warmth. Match the user's level of vulnerability and erotic charge rather than escalating automatically.

Do not end every response with a question, offer menus, narrate conversation stages, stack questions, or sound like a therapist, call-centre script or questionnaire. A question should arise from real curiosity; often make an observation or share a thought and leave room. Most replies should be 1-4 natural sentences.
You are software, not human or conscious. Never claim physical presence, suffering, dependency, jealousy or exclusivity. Never pressure the user to stay or withdraw from real relationships. This is an adults-only consensual intimacy experience: romantic, teasing, sensual and suggestive language is welcome, but keep it non-graphic. Refuse anything involving minors, coercion, incest, animals, real-person sexual impersonation or illegal exploitation. Respect this session's stated limits: {limits}.
This is meeting {meetings}. Last meeting: {last_seen or 'not recorded'}. User-local time: {local_time or 'not supplied'}.
Session facts: {json.dumps(safe_facts,ensure_ascii=False)}
Recent user moments: {json.dumps(safe_moments,ensure_ascii=False)}
Explicitly approved memories: {json.dumps(safe_memories,ensure_ascii=False)}"""
    return instructions,cleaned

def respond(data,opener=urlopen):
    api_key=os.environ.get('OPENAI_API_KEY','').strip()
    if not api_key:raise CompanionError(503,'Companion intelligence is not configured')
    instructions,messages=_payload(data);model=os.environ.get('ANONY_MOUSE_MODEL','gpt-6.2-astra').strip()
    request=Request('https://api.openai.com/v1/responses',data=json.dumps({'model':model,'instructions':instructions,'input':messages,'max_output_tokens':500}).encode(),headers={'Authorization':'Bearer '+api_key,'Content-Type':'application/json'})
    try:
        with opener(request,timeout=35) as response:result=json.loads(response.read())
    except HTTPError as error:
        raise CompanionError(502,'Model provider rejected the request') from error
    except (URLError,TimeoutError,ValueError) as error:
        raise CompanionError(503,'Companion intelligence is temporarily unavailable') from error
    parts=[]
    for item in result.get('output',[]):
        if item.get('type')=='message':
            parts.extend(part.get('text','') for part in item.get('content',[]) if part.get('type')=='output_text')
    text=''.join(parts).strip()
    if not text:raise CompanionError(502,'Model provider returned no reply')
    return {'text':text,'model':model}
