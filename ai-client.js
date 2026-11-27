'use strict';

/* Provider-neutral browser adapter. Production points this at a same-origin
   server gateway; provider credentials must never be shipped to the browser. */
(function(){
  function mock(){return document.querySelector('meta[name="anony-alpha-mock"]')?.content==='true'?window.AnonyAlphaMock:null;}
  function endpoint(action='respond'){
    const configured=document.querySelector('meta[name="anony-ai-endpoint"]')?.content.trim()||'';
    if(configured)return action==='respond'?configured:configured.replace(/\/respond$/,'/'+action);
    return location.hostname==='127.0.0.1'&&location.port==='8080'?`/api/companion/${action}`:'';
  }
  async function create({aboutYou,aboutPartner}){
    if(mock())return mock().create({aboutYou,aboutPartner});
    const url=endpoint('create');if(!url)return {error:'This build has no model intelligence connected'};
    const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),30000);
    try{
      const response=await fetch(url,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},signal:controller.signal,body:JSON.stringify({protocol:'anony-companion-v1',adult:true,aboutYou,aboutPartner})});
      const data=await response.json().catch(()=>({}));if(!response.ok)return {error:data.error||'Companion creation is unavailable'};
      return data;
    }catch{return {error:'Companion creation is unavailable'};}finally{clearTimeout(timeout);}
  }
  async function reply({profile,session,transcript,memories}){
    if(mock())return mock().reply({profile,session,transcript,memories});
    const url=endpoint();if(!url)return null;
    const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),15000);
    try{
      const response=await fetch(url,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},signal:controller.signal,body:JSON.stringify({
        protocol:'anony-companion-v1',adult:true,
        companion:{name:profile.name,shell:profile.shell,role:profile.role,interests:profile.interests,tone:profile.tone,limits:profile.limits},
        context:{
          turn:session.turn,
          facts:session.facts,
          moments:session.moments.slice(-8),
          approvedMemories:memories.slice(-12),
          meetings:session.meetings||1,
          lastSeen:session.lastSeen||'',
          localTime:new Date().toLocaleString([], {weekday:'long',hour:'2-digit',minute:'2-digit'})
        },
        messages:transcript.slice(-20)
      })});
      if(!response.ok){const data=await response.json().catch(()=>({}));return {error:data.error||'Companion intelligence is unavailable'};}const data=await response.json();
      return typeof data.text==='string'&&data.text.trim()?{text:data.text.trim(),pictureCue:data.pictureCue||''}:null;
    }catch{return {error:'Companion intelligence is unavailable'};}finally{clearTimeout(timeout);}
  }
  window.AnonyAI={create,reply,configured:()=>Boolean(mock()||endpoint()),mode:()=>mock()?'alpha-mock':'provider'};
})();
