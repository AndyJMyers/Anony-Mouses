"""Loopback-only server for evaluating the synthetic companion.

This deliberately has no accounts, payments or production mode. It keeps the
model credential server-side and makes the companion prototype easy to run
without initialising the legacy dating database.
"""
import argparse, json, threading, time
from collections import defaultdict, deque
from pathlib import Path
from wsgiref.simple_server import WSGIRequestHandler, make_server

from .companion import CompanionError, create_profile, respond

ASSETS={
    '/':('index.html','text/html; charset=utf-8'),
    '/index.html':('index.html','text/html; charset=utf-8'),
    '/companion.html':('companion.html','text/html; charset=utf-8'),
    '/companion.css':('companion.css','text/css; charset=utf-8'),
    '/companion.js':('companion.js','text/javascript; charset=utf-8'),
    '/alpha-mock.js':('alpha-mock.js','text/javascript; charset=utf-8'),
    '/leslie-pack.js':('leslie-pack.js','text/javascript; charset=utf-8'),
    '/conversation-engine.js':('conversation-engine.js','text/javascript; charset=utf-8'),
    '/ai-client.js':('ai-client.js','text/javascript; charset=utf-8'),
    '/mouse-avatar.js':('mouse-avatar.js','text/javascript; charset=utf-8'),
    '/style.css':('style.css','text/css; charset=utf-8'),
    '/assets/leslie-profile.png':('assets/leslie-profile.png','image/png'),
    '/assets/leslie-profile.webp':('assets/leslie-profile.webp','image/webp'),
    '/assets/leslie-portrait.webp':('assets/leslie-profile.webp','image/webp'),
    '/assets/leslie-live-20261128.webp':('assets/leslie-profile.webp','image/webp'),
    '/assets/bio-cyber-mouse-hero.webp':('assets/bio-cyber-mouse-hero.webp','image/webp'),
    '/assets/scene-arrival-rain.webp':('assets/scene-arrival-rain.webp','image/webp'),
    '/assets/scene-spark-neon.webp':('assets/scene-spark-neon.webp','image/webp'),
    '/assets/scene-afterglow-fire.webp':('assets/scene-afterglow-fire.webp','image/webp')}

class CompanionApp:
    def __init__(self,origin='http://127.0.0.1:8080',responder=respond,creator=create_profile,clock=time.time):
        self.origin,self.responder,self.creator,self.clock=origin,responder,creator,clock
        self.root=Path(__file__).resolve().parent.parent
        self.attempts=defaultdict(deque);self.lock=threading.Lock()

    def _allow(self,peer):
        now=self.clock()
        with self.lock:
            attempts=self.attempts[peer]
            while attempts and attempts[0]<=now-3600:attempts.popleft()
            if len(attempts)>=60:return False
            attempts.append(now);return True

    @staticmethod
    def _headers(content_type,length):
        return [('Content-Type',content_type),('Content-Length',str(length)),('Cache-Control','no-store'),
            ('X-Content-Type-Options','nosniff'),('Referrer-Policy','no-referrer'),
            ('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self'; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'")]

    def __call__(self,env,start):
        status=200
        try:
            method,path=env.get('REQUEST_METHOD','GET'),env.get('PATH_INFO','/')
            if env.get('HTTP_HOST')!=self.origin.split('://',1)[1]:raise CompanionError(403,'Unexpected host')
            if method=='GET' and path in ASSETS:
                filename,mime=ASSETS[path];body=(self.root/filename).read_bytes()
                start('200 OK',self._headers(mime,len(body)));return [body]
            if path=='/api/health' and method=='GET':result={'status':'local-companion-development','production_enabled':False}
            elif path in ('/api/companion/respond','/api/companion/create') and method=='POST':
                if env.get('HTTP_ORIGIN') not in (None,self.origin):raise CompanionError(403,'Unexpected origin')
                if env.get('CONTENT_TYPE','').split(';')[0]!='application/json':raise CompanionError(415,'Use application/json')
                try:length=int(env.get('CONTENT_LENGTH') or '0')
                except ValueError:raise CompanionError(400,'Invalid request size')
                if not 0<length<=16384:raise CompanionError(413,'Request too large or empty')
                try:data=json.loads(env['wsgi.input'].read(length))
                except (ValueError,UnicodeError):raise CompanionError(400,'Invalid JSON')
                if not isinstance(data,dict):raise CompanionError(400,'JSON object required')
                if not self._allow(env.get('REMOTE_ADDR','unknown')):raise CompanionError(429,'Try again later')
                result=(self.creator if path.endswith('/create') else self.responder)(data)
            else:raise CompanionError(404,'Page unavailable')
        except CompanionError as error:status,result=error.status,{'error':error.message}
        except Exception:status,result=500,{'error':'Local companion service error'}
        body=json.dumps(result,ensure_ascii=False).encode()
        names={200:'OK',400:'Bad Request',403:'Forbidden',404:'Not Found',413:'Content Too Large',415:'Unsupported Media Type',429:'Too Many Requests',500:'Internal Server Error',502:'Bad Gateway',503:'Service Unavailable'}
        start(f'{status} {names.get(status,"Error")}',self._headers('application/json; charset=utf-8',len(body)));return [body]

class QuietHandler(WSGIRequestHandler):
    def log_message(self,*args):pass

def main():
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--port',type=int,default=8080);args=parser.parse_args()
    origin=f'http://127.0.0.1:{args.port}'
    print(f'Local companion: {origin}/companion.html (development only)')
    with make_server('127.0.0.1',args.port,CompanionApp(origin),handler_class=QuietHandler) as server:server.serve_forever()

if __name__=='__main__':main()
