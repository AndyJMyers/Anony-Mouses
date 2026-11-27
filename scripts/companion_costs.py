"""Estimate model-token cost for one companion month; not a provider quote."""
import argparse, json

# Standard short-context rates checked 27 November 2026, USD per million tokens.
RATES={'gpt-6.2-astra':(8.0,40.0),'gpt-6.2-sol':(2.0,10.0),'gpt-6.1-terra':(1.0,5.0),'gpt-6-luna':(0.10,0.50)}

def estimate(model='gpt-6.2-sol',messages=1000,user_tokens=45,assistant_tokens=90,instructions_tokens=900,context_messages=20,opener_tokens=60):
    values=(messages,user_tokens,assistant_tokens,instructions_tokens,context_messages,opener_tokens)
    if model not in RATES:raise ValueError('Unknown model price')
    if any(type(value) is not int or value<0 for value in values) or not 1<=context_messages<=40:raise ValueError('Use nonnegative integer assumptions and 1-40 context messages')
    transcript=[opener_tokens];input_tokens=output_tokens=0
    for _ in range(messages):
        transcript.append(user_tokens)
        input_tokens+=instructions_tokens+sum(transcript[-context_messages:])
        output_tokens+=assistant_tokens
        transcript.append(assistant_tokens)
    input_rate,output_rate=RATES[model]
    input_cost=input_tokens*input_rate/1_000_000;output_cost=output_tokens*output_rate/1_000_000
    return {'model':model,'patron_messages':messages,'input_tokens':input_tokens,'output_tokens':output_tokens,
        'input_cost_usd':round(input_cost,4),'output_cost_usd':round(output_cost,4),'model_cost_usd':round(input_cost+output_cost,4),
        'assumptions':{'user_tokens':user_tokens,'assistant_tokens':assistant_tokens,'instructions_tokens':instructions_tokens,'context_messages':context_messages,'opener_tokens':opener_tokens},
        'excluded':'One-off three-profile creation, reasoning-token variation, retries, moderation, images, hosting, payments, tax, support and currency conversion.'}

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--model',choices=RATES,default='gpt-6.2-sol');parser.add_argument('--messages',type=int,default=1000)
    parser.add_argument('--user-tokens',type=int,default=45);parser.add_argument('--assistant-tokens',type=int,default=90)
    parser.add_argument('--instructions-tokens',type=int,default=900);parser.add_argument('--context-messages',type=int,default=20)
    args=parser.parse_args()
    try:result=estimate(args.model,args.messages,args.user_tokens,args.assistant_tokens,args.instructions_tokens,args.context_messages)
    except ValueError as error:parser.error(str(error))
    print(json.dumps(result,indent=2))

if __name__=='__main__':main()
