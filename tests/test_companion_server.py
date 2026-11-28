import io, json, unittest
from backend.companion_server import CompanionApp

def call(app,path='/',method='GET',payload=None,origin=None,peer='127.0.0.1'):
    raw=json.dumps(payload).encode() if payload is not None else b'';captured={}
    env={'REQUEST_METHOD':method,'PATH_INFO':path,'HTTP_HOST':'127.0.0.1:8080','REMOTE_ADDR':peer,
        'CONTENT_TYPE':'application/json' if payload is not None else '','CONTENT_LENGTH':str(len(raw)),'wsgi.input':io.BytesIO(raw)}
    if origin is not None:env['HTTP_ORIGIN']=origin
    body=b''.join(app(env,lambda status,headers:captured.update(status=status,headers=dict(headers))))
    return int(captured['status'].split()[0]),json.loads(body) if captured['headers']['Content-Type'].startswith('application/json') else body

class CompanionServerTests(unittest.TestCase):
    def test_health_is_explicitly_not_production(self):
        status,body=call(CompanionApp())
        self.assertEqual(status,200);self.assertIn(b'Never be lonely again',body)
        self.assertEqual(call(CompanionApp(),'/companion.html')[0],200)
        self.assertEqual(call(CompanionApp(),'/alpha-mock.js')[0],200)
        self.assertEqual(call(CompanionApp(),'/leslie-pack.js')[0],200)
        self.assertEqual(call(CompanionApp(),'/assets/leslie-profile.png')[0],200)
        self.assertEqual(call(CompanionApp(),'/assets/leslie-profile.webp')[0],200)
        self.assertEqual(call(CompanionApp(),'/assets/leslie-portrait.webp')[0],200)
        self.assertEqual(call(CompanionApp(),'/assets/leslie-live-20261128.webp')[0],200)
        status,body=call(CompanionApp(),'/api/health')
        self.assertEqual((status,body['production_enabled']),(200,False))

    def test_memory_is_natural_and_has_no_per_message_prompt(self):
        _,markup=call(CompanionApp(),'/companion.html')
        _,script=call(CompanionApp(),'/companion.js')
        self.assertNotIn(b'id="memoryProposal"',markup)
        self.assertNotIn(b'id="acceptMemory"',markup)
        self.assertNotIn(b'id="rejectMemory"',markup)
        self.assertIn(b'rememberNaturally(text)',script)
        self.assertIn(b'review or erase them at any time',markup)

    def test_connection_flow_contains_map_and_real_leslie_portrait(self):
        _,markup=call(CompanionApp(),'/companion.html')
        _,script=call(CompanionApp(),'/companion.js')
        self.assertIn(b'id="connectionMap"',markup)
        self.assertIn(b'data-map-index="0"',markup)
        self.assertIn(b'renderConnectionMap()',script)
        self.assertIn(b"image.src='assets/leslie-live-20261128.webp'",script)
        self.assertIn(b"$('connectionMap').hidden=true",script)
        self.assertIn(b'id="openConnectionMap"',markup)
        self.assertIn(b"$('openConnectionMap').addEventListener",script)
        self.assertNotIn(b'id="consentCheck"',markup)

    def test_same_origin_json_reaches_responder(self):
        seen=[];app=CompanionApp(responder=lambda data:seen.append(data) or {'text':'hello'})
        status,body=call(app,'/api/companion/respond','POST',{'protocol':'anony-companion-v1'},'http://127.0.0.1:8080')
        self.assertEqual((status,body['text']),(200,'hello'));self.assertEqual(seen[0]['protocol'],'anony-companion-v1')

    def test_creation_route_uses_creator(self):
        seen=[];app=CompanionApp(creator=lambda data:seen.append(data) or {'role':'girlfriend','main':{'name':'Rae'}})
        status,body=call(app,'/api/companion/create','POST',{'aboutYou':'hello'},'http://127.0.0.1:8080')
        self.assertEqual((status,body['role']),(200,'girlfriend'));self.assertEqual(seen[0]['aboutYou'],'hello')

    def test_cross_origin_and_oversized_requests_are_rejected(self):
        app=CompanionApp(responder=lambda _:{'text':'no'})
        self.assertEqual(call(app,'/api/companion/respond','POST',{},'https://attacker.example')[0],403)
        captured={};env={'REQUEST_METHOD':'POST','PATH_INFO':'/api/companion/respond','HTTP_HOST':'127.0.0.1:8080','REMOTE_ADDR':'x','CONTENT_TYPE':'application/json','CONTENT_LENGTH':'20000','wsgi.input':io.BytesIO(b'{}')}
        app(env,lambda status,headers:captured.update(status=status));self.assertTrue(captured['status'].startswith('413'))

    def test_rate_limit_is_per_peer(self):
        now=[10000];app=CompanionApp(responder=lambda _:{'text':'ok'},clock=lambda:now[0])
        for _ in range(60):self.assertEqual(call(app,'/api/companion/respond','POST',{},peer='one')[0],200)
        self.assertEqual(call(app,'/api/companion/respond','POST',{},peer='one')[0],429)
        self.assertEqual(call(app,'/api/companion/respond','POST',{},peer='two')[0],200)
        now[0]+=3601;self.assertEqual(call(app,'/api/companion/respond','POST',{},peer='one')[0],200)

if __name__=='__main__':unittest.main()
