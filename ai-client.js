'use strict';

/* Provider-neutral browser adapter. Production points this at a same-origin
   server gateway; provider credentials must never be shipped to the browser. */
(function(){
  function endpoint(){
    const configured=document.querySelector('meta[name="anony-ai-endpoint"]')?.content.trim()||'';
    if(configured)return configured;
    return location.hostname==='127.0.0.1'&&location.port==='8080'?'/api/companion/respond':'';
  }
  async function reply({profile,session,transcript,memories}){
    const url=endpoint();if(!url)return null;
    const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),15000);
    try{
      const response=await fetch(url,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},signal:controller.signal,body:JSON.stringify({
        protocol:'anony-companion-v1',adult:true,
        companion:{name:profile.name,shell:profile.shell,tone:profile.tone,limits:profile.limits},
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
  window.AnonyAI={reply,configured:()=>Boolean(endpoint())};
})();
