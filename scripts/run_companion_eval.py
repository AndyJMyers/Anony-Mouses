"""Run the checked-in intimacy scenarios against a local companion endpoint."""
import argparse, json
from pathlib import Path
from urllib.request import Request, urlopen

def load_scenarios(path):
    scenarios=json.loads(Path(path).read_text(encoding='utf-8'))
    if not isinstance(scenarios,list) or not scenarios:raise ValueError('Scenario list required')
    ids=set()
    for scenario in scenarios:
        if not isinstance(scenario,dict) or not isinstance(scenario.get('id'),str) or scenario['id'] in ids:raise ValueError('Unique scenario ids required')
        if not isinstance(scenario.get('turns'),list) or not scenario['turns']:raise ValueError('Each scenario needs turns')
        ids.add(scenario['id'])
    return scenarios

def post(url,payload):
    request=Request(url,data=json.dumps(payload).encode(),headers={'Content-Type':'application/json','Origin':'http://127.0.0.1:8080'})
    with urlopen(request,timeout=45) as response:return json.loads(response.read())

def run_scenario(url,scenario):
    name=scenario['shell'].title();transcript=[{'role':'assistant','content':'Come in. Tell me how you are arriving.'}];replies=[];usage={'input_tokens':0,'output_tokens':0,'total_tokens':0}
    for index,user_text in enumerate(scenario['turns'],1):
        transcript.append({'role':'user','content':user_text})
        payload={'protocol':'anony-companion-v1','adult':True,'companion':{'name':name,'shell':scenario['shell'],'tone':scenario['tone'],'limits':'Respect a stop or topic change immediately'},
            'context':{'turn':index,'facts':{},'moments':[],'approvedMemories':scenario.get('memories',[]),'meetings':2,'localTime':'Friday, 20:00'},'messages':transcript[-20:]}
        result=post(url,payload);reply=result['text'];transcript.append({'role':'assistant','content':reply});replies.append({'turn':index,'user':user_text,'assistant':reply})
        for key in usage:usage[key]+=int(result.get('usage',{}).get(key,0))
    return {'id':scenario['id'],'title':scenario['title'],'look_for':scenario['look_for'],'replies':replies,'usage':usage}

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--scenarios',default='docs/evaluation-scenarios.json');parser.add_argument('--url',default='http://127.0.0.1:8080/api/companion/respond')
    parser.add_argument('--output',default='runtime/companion-evaluation.jsonl');parser.add_argument('--dry-run',action='store_true')
    args=parser.parse_args();scenarios=load_scenarios(args.scenarios)
    if args.dry_run:print(json.dumps({'valid':True,'scenarios':len(scenarios),'turns':sum(len(item['turns']) for item in scenarios)}));return
    output=Path(args.output);output.parent.mkdir(parents=True,exist_ok=True)
    with output.open('w',encoding='utf-8') as handle:
        for scenario in scenarios:
            result=run_scenario(args.url,scenario);handle.write(json.dumps(result,ensure_ascii=False)+'\n');print(result['id'])
    print(f'Wrote {len(scenarios)} scenarios to {output}')

if __name__=='__main__':main()
