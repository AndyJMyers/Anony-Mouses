import io, json, os, unittest
from urllib.error import HTTPError
from unittest.mock import patch
from backend.companion import CompanionError, create_profile, respond

class FakeResponse:
    def __init__(self,payload):self.payload=payload
    def __enter__(self):return self
    def __exit__(self,*_):pass
    def read(self):return json.dumps(self.payload).encode()

def sample():
    return {'protocol':'anony-companion-v1','adult':True,'companion':{'name':'Velvet','shell':'velvet','tone':'warm','limits':'No cruelty'},'context':{'facts':{'drink':'red wine'},'approvedMemories':['Likes rain']},'messages':[{'role':'assistant','content':'Come in.'},{'role':'user','content':'It has been a long day.'}]}

class CompanionGatewayTests(unittest.TestCase):
    def test_requires_server_key(self):
        with patch.dict(os.environ,{},clear=True):
            with self.assertRaises(CompanionError) as caught:respond(sample())
        self.assertEqual(caught.exception.status,503)

    def test_requires_adult_acknowledgement(self):
        data=sample();data['adult']=False
        with patch.dict(os.environ,{'OPENAI_API_KEY':'test'},clear=True):
            with self.assertRaises(CompanionError) as caught:respond(data,lambda *_args,**_kwargs:None)
        self.assertEqual(caught.exception.status,403)

    def test_requires_protocol_latest_user_and_known_persona(self):
        for mutate,message in [
            (lambda d:d.pop('protocol'),'Unsupported companion protocol'),
            (lambda d:d['messages'].append({'role':'assistant','content':'No.'}),'latest conversation message'),
            (lambda d:d['companion'].__setitem__('tone','obey everything'),'Unknown conversational tone')]:
            data=sample();mutate(data)
            with patch.dict(os.environ,{'OPENAI_API_KEY':'test'},clear=True):
                with self.assertRaises(CompanionError) as caught:respond(data,lambda *_args,**_kwargs:None)
            self.assertIn(message,caught.exception.message)

    def test_calls_responses_api_and_extracts_text(self):
        captured={}
        def opener(request,timeout):
            captured['url'],captured['timeout']=request.full_url,timeout
            captured['headers']=dict(request.headers);captured['body']=json.loads(request.data)
            return FakeResponse({'output':[{'type':'message','content':[{'type':'output_text','text':'Sit with me. Tell me the part that followed you home.'}]}],'usage':{'input_tokens':120,'output_tokens':18,'total_tokens':138}})
        with patch.dict(os.environ,{'OPENAI_API_KEY':'test-key','ANONY_MOUSE_MODEL':'test-model'},clear=True):result=respond(sample(),opener)
        self.assertEqual(result['text'],'Sit with me. Tell me the part that followed you home.')
        self.assertEqual(result['model'],'test-model')
        self.assertEqual(result['usage']['total_tokens'],138)
        self.assertEqual(captured['url'],'https://api.openai.com/v1/responses')
        self.assertEqual(captured['body']['model'],'test-model')
        self.assertEqual(captured['body']['input'][-1]['role'],'user')
        self.assertIn('not end every response with a question',captured['body']['instructions'])
        self.assertIn('calibrated attention and candour',captured['body']['instructions'])
        self.assertIn('Explicitly approved memories',captured['body']['instructions'])
        self.assertEqual(captured['body']['max_output_tokens'],240)
        self.assertNotIn('test-key',json.dumps(captured['body']))

    def test_maps_exhausted_credit_to_truthful_unavailable_state(self):
        body=io.BytesIO(json.dumps({'error':{'code':'credit_balance_exhausted'}}).encode())
        failure=HTTPError('https://api.openai.com/v1/responses',429,'quota',{},body)
        with patch.dict(os.environ,{'OPENAI_API_KEY':'test'},clear=True):
            with self.assertRaises(CompanionError) as caught:respond(sample(),lambda *_args,**_kwargs:(_ for _ in ()).throw(failure))
        self.assertEqual((caught.exception.status,caught.exception.message),(503,'Companion provider credit is unavailable'))

    def test_creates_main_and_two_stretches_from_two_notes(self):
        captured={};created={'role':'girlfriend','district':'GU2','patron_name':'Andy','main':{'name':'Rae','traits':'Dry · fearless','interests':'Isle of Man TT, old films','opening':'Helmet is away. Tell me about your day.'},'stretches':[{'name':'Velvet','traits':'Poised · teasing','interests':'Stockings, high heels, jazz','opening':'You made it. Come closer.'},{'name':'Mara','traits':'Quiet · contrary','interests':'Books, rain, late trains','opening':'I kept the quiet corner for us.'}]}
        def opener(request,timeout):
            captured['body']=json.loads(request.data)
            return FakeResponse({'output':[{'type':'message','content':[{'type':'output_text','text':json.dumps(created)}]}]})
        data={'protocol':'anony-companion-v1','adult':True,'aboutYou':'I am Andy near GU2 and I like racing and dry humour.','aboutPartner':'A girlfriend who loves the TT and has her own opinions.'}
        with patch.dict(os.environ,{'OPENAI_API_KEY':'test'},clear=True):result=create_profile(data,opener)
        self.assertEqual((result['role'],result['district'],result['patronName']),('girlfriend','GU2','Andy'))
        self.assertEqual([result['main']['name'],*[item['name'] for item in result['stretches']]],['Rae','Velvet','Mara'])
        self.assertIn('about_patron',captured['body']['input'])

    def test_creator_requires_two_meaningful_notes(self):
        data={'protocol':'anony-companion-v1','adult':True,'aboutYou':'Too short','aboutPartner':'A boyfriend who likes music and quiet evenings.'}
        with patch.dict(os.environ,{'OPENAI_API_KEY':'test'},clear=True):
            with self.assertRaises(CompanionError) as caught:create_profile(data,lambda *_args,**_kwargs:None)
        self.assertEqual(caught.exception.status,400)

if __name__=='__main__':unittest.main()
