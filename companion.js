'use strict';

const $=id=>document.getElementById(id);
const shells={
  velvet:{name:'Velvet',traits:'Warm · poised',avatar:{fur:'cream',hair:'waves',hairColour:'silver',outfit:'dress',colour:'red',trim:'gold',sparkles:'stars',accessory:'pearls',face:'soft',facialHair:'none'}},
  cipher:{name:'Cipher',traits:'Witty · direct',avatar:{fur:'charcoal',hair:'crop',hairColour:'pink',outfit:'leather',colour:'navy',trim:'gold',sparkles:'none',accessory:'glasses',face:'rugged',facialHair:'none'}},
  moss:{name:'Moss',traits:'Patient · tender',avatar:{fur:'cocoa',hair:'long',hairColour:'auburn',outfit:'knit',colour:'green',trim:'gold',sparkles:'stars',accessory:'none',face:'soft',facialHair:'none'}}
};
const pictureScenes={
  rain:{src:'assets/scene-arrival-rain.webp',label:'RAINY ARRIVAL'},
  neon:{src:'assets/scene-spark-neon.webp',label:'NEON SPARK'},
  fire:{src:'assets/scene-afterglow-fire.webp',label:'FIRESIDE AFTERGLOW'}
};

let selected='velvet',remaining=100,profile=null,memories=[],pendingMemory='';
let pictureCue='',pictureQueued=false;
let conversationSession=null;
let transcript=[];

function memoryKey(){
  const who=(profile&&profile.patron||'guest').toLowerCase().replace(/[^a-z0-9_-]/g,'').slice(0,24);
  return `anony-memory-v1:${selected}:${who}`;
}
function readRelationship(){
  if(!profile.memory)return {memories:[],meetings:1,lastSeen:''};
  try{
    const saved=JSON.parse(localStorage.getItem(memoryKey())||'{}');
    return {memories:Array.isArray(saved.memories)?saved.memories.slice(-12):[],meetings:Math.max(1,Number(saved.meetings||0)+1),lastSeen:String(saved.lastSeen||'')};
  }catch{return {memories:[],meetings:1,lastSeen:''};}
}
function saveRelationship(){
  if(!profile||!profile.memory)return;
  localStorage.setItem(memoryKey(),JSON.stringify({memories:memories.slice(-12),meetings:conversationSession.meetings,lastSeen:new Date().toISOString()}));
}

for(const [key,shell] of Object.entries(shells)){
  const target=$('shell'+key[0].toUpperCase()+key.slice(1));
  target.innerHTML=AnonyMouse.svg(shell.avatar,'real',key==='velvet'?'coquettish':'portrait');
}

document.querySelectorAll('.shell').forEach(button=>button.addEventListener('click',()=>{
  selected=button.dataset.shell;
  document.querySelectorAll('.shell').forEach(item=>{
    const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-checked',String(active));
  });
  $('companionName').value=shells[selected].name;
  $('startName').textContent=shells[selected].name;
}));

function addBubble(author,text,kind){
  const article=document.createElement('article');article.className='bubble '+kind;
  const label=document.createElement('b');label.textContent=author;
  const copy=document.createElement('div');copy.textContent=text;
  article.append(label,copy);$('messages').append(article);$('messages').scrollTop=$('messages').scrollHeight;
}
function addTyping(){
  const article=document.createElement('article');article.className='bubble mouse typing';article.setAttribute('aria-label',profile.name+' is composing');article.textContent='•••';$('messages').append(article);$('messages').scrollTop=$('messages').scrollHeight;return article;
}
function sentCount(){return 100-remaining;}
function phaseIndex(){const sent=sentCount();return sent<=1?0:sent<=4?1:sent<=7?2:3;}
function updateArc(){document.querySelectorAll('#eveningArc span').forEach((item,index)=>item.classList.toggle('active',index===phaseIndex()));}
function inferScene(){
  const shared=conversationSession&&conversationSession.facts.atmosphere?conversationSession.facts.atmosphere:'';
  const words=(pictureCue+' '+shared).toLowerCase();
  if(/neon|city|electric|cocktail|playful/.test(words))return pictureScenes.neon;
  if(/fire|fireside|hearth|blanket|knit|quiet|soft/.test(words))return pictureScenes.fire;
  if(/rain|storm|wine|window|warm/.test(words))return pictureScenes.rain;
  return [pictureScenes.rain,pictureScenes.rain,pictureScenes.neon,pictureScenes.fire][phaseIndex()];
}
function productionPrompt(){
  const phase=['arrival','unwinding','charged closeness','quiet afterglow'][phaseIndex()];
  const shared=conversationSession&&conversationSession.facts.atmosphere?`; shared-session atmosphere: ${conversationSession.facts.atmosphere}`:'';
  return `A fictional adult bio-cyber mouse companion named ${profile.name}; ${shells[profile.shell].traits.toLowerCase()}; ${phase}; participant direction: ${pictureCue||'choose a fitting intimate evening moment'}${shared}; cinematic, fully clothed, non-explicit, no text; preserve the chosen companion and stated boundaries.`;
}
function addPicture(reason){
  if(!profile.pictures)return;
  const scene=inferScene(),figure=document.createElement('figure');figure.className='picture-beat';
  const image=document.createElement('img');image.src=scene.src;image.alt=`${scene.label}: fully clothed fictional adult bio-cyber mouse concept`;
  const caption=document.createElement('figcaption'),title=document.createElement('b'),note=document.createElement('span');
  title.textContent=`${profile.name.toUpperCase()} / ${scene.label} / FICTIONAL CONCEPT`;
  const sharedDirection=conversationSession&&conversationSession.facts.atmosphere?conversationSession.facts.atmosphere:'the rhythm of the evening';
  note.textContent=`Direction: ${pictureCue||sharedDirection} · ${reason}. Library image—not generated from this chat.`;
  caption.append(title,note);
  const details=document.createElement('details'),summary=document.createElement('summary'),prompt=document.createElement('p');
  summary.textContent='See the proposed live-image direction';prompt.textContent=productionPrompt();details.append(summary,prompt);
  figure.append(image,caption,details);$('messages').append(figure);$('messages').scrollTop=$('messages').scrollHeight;pictureQueued=false;
}

async function companionReply(text){
  const live=await AnonyAI.reply({profile,session:conversationSession,transcript,memories});
  if(live&&live.text){if(live.pictureCue)pictureCue=live.pictureCue;return live.text;}
  throw new Error(live&&live.error?live.error:'This build has no model intelligence connected');
}
function possibleMemory(text){
  if(!profile.memory)return '';
  const explicit=text.match(/remember (?:that|this)\s+(.{3,90})/i);
  if(explicit)return explicit[1].replace(/^./,c=>c.toUpperCase());
  // Suggest only stable, volunteered preferences. Sensitive disclosures remain
  // session context unless the user explicitly asks for them to be remembered.
  const preference=text.match(/\b(?:i (?:really )?(?:like|love|prefer)|my favou?rite (?:thing|place|drink|music|film|book) is)\s+(.{3,72})/i);
  if(!preference)return '';
  const value=preference[1].replace(/[.!?]+$/,'').trim();
  if(/\b(?:sex|naked|underwear|trauma|diagnos|medication|address|phone|email)\b/i.test(value))return '';
  return `You like ${value}`;
}
function showMemoryProposal(text){pendingMemory=text;$('memoryText').textContent=text;$('memoryProposal').hidden=!text;}
function renderMemories(){
  $('memoryCount').textContent=memories.length;$('memoryList').replaceChildren();
  if(!memories.length){const empty=document.createElement('p');empty.className='empty-memory';empty.textContent='Nothing retained.';$('memoryList').append(empty);return;}
  memories.forEach((text,index)=>{const row=document.createElement('div');row.className='memory-item';const copy=document.createElement('p');copy.textContent=text;const remove=document.createElement('button');remove.type='button';remove.textContent='Remove';remove.addEventListener('click',()=>{memories.splice(index,1);renderMemories();});row.append(copy,remove);$('memoryList').append(row);});
}

$('quickStartForm').addEventListener('submit',event=>{
  event.preventDefault();const data=new FormData(event.currentTarget);
  profile={name:data.get('name').trim()||shells[selected].name,patron:data.get('patron').trim(),tone:data.get('tone'),limits:data.get('limits').trim(),memory:data.get('memory')==='on',pictures:data.get('pictures')==='on',shell:selected};
  if(!$('consentCheck').checked)return;
  conversationSession=AnonyConversation.create(profile);
  const relationship=readRelationship();memories=relationship.memories;
  conversationSession.meetings=relationship.meetings;conversationSession.lastSeen=relationship.lastSeen;
  saveRelationship();renderMemories();
  $('setupScreen').hidden=true;$('chatPanel').hidden=false;
  $('liveName').textContent=profile.name;$('liveTraits').textContent=shells[selected].traits;$('conversationTitle').textContent=profile.name;
  $('livePortrait').innerHTML=AnonyMouse.svg(shells[selected].avatar,'real',selected==='velvet'?'coquettish':'portrait');
  const openings={velvet:`Hi, ${profile.patron}. Come in. I kept the good chair for you. You don’t have to be interesting yet—just tell me what followed you home.`,cipher:`There you are, ${profile.patron}. Come in and shut the day outside. What is still taking up space in your head?`,moss:`Hi, ${profile.patron}. Sit with me for a moment. No performance required. What part of the day is still clinging to you?`};
  const remembered=memories[0]?` I remember ${memories[0].replace(/^You /i,'you ')}.`:'';
  const returning=relationship.meetings>1?`Welcome back.${remembered} `:'';
  const opening=returning+openings[profile.shell];
  transcript=[{role:'assistant',content:opening}];addBubble(profile.name,opening,'mouse');
  $('messageInput').focus();
});

$('composer').addEventListener('submit',event=>{
  event.preventDefault();const input=$('messageInput'),text=input.value.trim();if(!text||remaining<1)return;
  transcript.push({role:'user',content:text});addBubble('YOU',text,'user');input.value='';remaining-=1;$('quotaNumber').textContent=remaining;showMemoryProposal(possibleMemory(text));
  AnonyConversation.observe(conversationSession,text);
  const requestsPicture=/\b(picture|photo|image|portrait|show me|let me see|send me)\b/i.test(text);
  if(/no (more )?(pictures|photos|images)|words only/i.test(text))profile.pictures=false;
  if(requestsPicture){profile.pictures=true;pictureCue=text.slice(0,120);}
  const typing=addTyping(),delay=Math.min(950,420+text.length*7);
  setTimeout(async()=>{try{const reply=await companionReply(text);typing.remove();transcript.push({role:'assistant',content:reply});addBubble(profile.name,reply,'mouse');if(profile.pictures&&(requestsPicture||[4,8,12].includes(sentCount())))addPicture(requestsPicture?'requested in conversation':'a moment that grew from the conversation');}catch(error){typing.remove();remaining+=1;$('quotaNumber').textContent=remaining;addBubble('CONNECTION',`${error.message}. I won’t substitute a canned answer.`,'system');}},delay);
});

$('acceptMemory').addEventListener('click',()=>{if(pendingMemory&&!memories.includes(pendingMemory))memories.push(pendingMemory);saveRelationship();showMemoryProposal('');renderMemories();});
$('rejectMemory').addEventListener('click',()=>showMemoryProposal(''));
$('openMemory').addEventListener('click',()=>{renderMemories();if($('settingsDialog').open)$('settingsDialog').close();$('memoryDialog').showModal();});
$('clearMemory').addEventListener('click',()=>{memories=[];localStorage.removeItem(memoryKey());renderMemories();});
$('openSettings').addEventListener('click',()=>{$('settingsTone').value=profile.tone;$('settingsLimits').value=profile.limits;$('settingsMemory').checked=profile.memory;$('settingsPictures').checked=profile.pictures;$('settingsDialog').showModal();});
$('saveSettings').addEventListener('click',()=>{profile.tone=$('settingsTone').value;profile.limits=$('settingsLimits').value.trim();profile.memory=$('settingsMemory').checked;profile.pictures=$('settingsPictures').checked;$('settingsDialog').close();});
document.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>$(button.dataset.close).close()));
renderMemories();
