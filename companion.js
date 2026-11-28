'use strict';

const $=id=>document.getElementById(id);
const MONTHLY_MESSAGES=1000;
const avatarPresets={
  girlfriend:[
    {fur:'cream',hair:'waves',hairColour:'silver',outfit:'dress',colour:'red',trim:'gold',sparkles:'stars',accessory:'pearls',face:'soft',facialHair:'none'},
    {fur:'charcoal',hair:'crop',hairColour:'pink',outfit:'leather',colour:'navy',trim:'gold',sparkles:'none',accessory:'glasses',face:'soft',facialHair:'none'},
    {fur:'cocoa',hair:'long',hairColour:'auburn',outfit:'knit',colour:'green',trim:'gold',sparkles:'stars',accessory:'none',face:'soft',facialHair:'none'}],
  boyfriend:[
    {fur:'charcoal',hair:'crop',hairColour:'dark',outfit:'leather',colour:'navy',trim:'gold',sparkles:'none',accessory:'glasses',face:'rugged',facialHair:'stubble'},
    {fur:'cocoa',hair:'waves',hairColour:'auburn',outfit:'jacket',colour:'green',trim:'gold',sparkles:'none',accessory:'none',face:'rugged',facialHair:'beard'},
    {fur:'cream',hair:'long',hairColour:'silver',outfit:'knit',colour:'red',trim:'gold',sparkles:'stars',accessory:'none',face:'soft',facialHair:'none'}]
};
const pictureScenes={
  rain:{src:'assets/scene-arrival-rain.webp',label:'RAINY ARRIVAL'},
  neon:{src:'assets/scene-spark-neon.webp',label:'NEON SPARK'},
  fire:{src:'assets/scene-afterglow-fire.webp',label:'FIRESIDE AFTERGLOW'}
};

let selected='velvet',remaining=MONTHLY_MESSAGES,profile=null,memories=[];
let pictureCue='',pictureQueued=false;
let conversationSession=null,selectedMapIndex=0;
let transcript=[];

function memoryKey(){
  const who=(profile&&profile.patron||'guest').toLowerCase().replace(/[^a-z0-9_-]/g,'').slice(0,24);
  const partner=(profile&&profile.name||'companion').toLowerCase().replace(/[^a-z0-9_-]/g,'').slice(0,24);
  return `anony-memory-v2:${profile&&profile.role||'companion'}:${partner}:${who}`;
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

function shellFor(role){return role==='boyfriend'?'cipher':'velvet';}
function avatarFor(index){return avatarPresets[profile.role][index%avatarPresets[profile.role].length];}

function addBubble(author,text,kind){
  const article=document.createElement('article');article.className='bubble '+kind;
  const label=document.createElement('b');label.textContent=author;
  const copy=document.createElement('div');copy.textContent=text;
  article.append(label,copy);$('messages').append(article);$('messages').scrollTop=$('messages').scrollHeight;
}
function addTyping(){
  const article=document.createElement('article');article.className='bubble mouse typing';article.setAttribute('aria-label',profile.name+' is composing');article.textContent='•••';$('messages').append(article);$('messages').scrollTop=$('messages').scrollHeight;return article;
}
function sentCount(){return transcript.filter(item=>item.role==='user').length;}
function syncQuota(){
  $('quotaNumber').textContent=remaining;
  const exhausted=remaining<1,input=$('messageInput'),button=$('composer').querySelector('button');
  input.disabled=exhausted;button.disabled=exhausted;
  if(exhausted)input.placeholder='Monthly message allowance used';
}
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
  return `A fictional adult bio-cyber mouse ${profile.role} named ${profile.name}; ${profile.traits}; interests: ${profile.interests}; fictional ${profile.district} setting; ${phase}; participant direction: ${pictureCue||'choose a fitting intimate evening moment'}${shared}; cinematic, fully clothed, non-explicit, no text; preserve the chosen companion and stated boundaries.`;
}
function addPicture(reason){
  if(!profile.pictures)return;
  const scene=inferScene(),figure=document.createElement('figure');figure.className='picture-beat';
  const image=document.createElement('img');image.src=scene.src;image.alt=`${scene.label}: ${profile.name} after dark`;
  const caption=document.createElement('figcaption'),title=document.createElement('b'),note=document.createElement('span');
  title.textContent=`${profile.name.toUpperCase()} / ${scene.label}`;
  const sharedDirection=conversationSession&&conversationSession.facts.atmosphere?conversationSession.facts.atmosphere:'the rhythm of the evening';
  note.textContent=`${pictureCue||sharedDirection} · ${reason}.`;
  caption.append(title,note);
  figure.append(image,caption);$('messages').append(figure);$('messages').scrollTop=$('messages').scrollHeight;pictureQueued=false;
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
function rememberNaturally(text){
  const remembered=possibleMemory(text);
  if(!remembered||memories.includes(remembered))return;
  memories.push(remembered);memories=memories.slice(-12);saveRelationship();renderMemories();
}
function renderMemories(){
  $('memoryCount').textContent=memories.length;$('memoryList').replaceChildren();
  if(!memories.length){const empty=document.createElement('p');empty.className='empty-memory';empty.textContent='Nothing retained.';$('memoryList').append(empty);return;}
  memories.forEach((text,index)=>{const row=document.createElement('div');row.className='memory-item';const copy=document.createElement('p');copy.textContent=text;const remove=document.createElement('button');remove.type='button';remove.textContent='Remove';remove.addEventListener('click',()=>{memories.splice(index,1);renderMemories();});row.append(copy,remove);$('memoryList').append(row);});
}

function renderRoster(){
  $('stretchList').replaceChildren();
  profile.roster.forEach((person,index)=>{
    const card=document.createElement('div');card.className='stretch-card'+(index===profile.activeIndex?' active':'');
    const name=document.createElement('b');name.textContent=`${person.name} · ${index===0?'MAIN':'STRETCH '+index}`;
    const traits=document.createElement('span');traits.textContent=person.traits;
    const button=document.createElement('button');button.type='button';button.textContent=index===profile.activeIndex?'Current':'Open channel';button.disabled=index===profile.activeIndex;
    button.addEventListener('click',()=>activatePartner(index));card.append(name,traits,button);$('stretchList').append(card);
  });
}

function setCompanionPortrait(container,person,index){
  container.replaceChildren();
  if(person.name==='Leslie'){
    const image=document.createElement('img');image.src='assets/leslie-live-20261128.webp';image.alt='Leslie';container.append(image);return;
  }
  container.innerHTML=AnonyMouse.svg(avatarFor(index),'real',profile.role==='girlfriend'?'coquettish':'portrait');
}
function selectMapPartner(index){
  selectedMapIndex=index;const person=profile.roster[index];
  document.querySelectorAll('[data-map-index]').forEach((button,buttonIndex)=>{const selected=buttonIndex===index;button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',String(selected));});
  setCompanionPortrait($('mapProfilePortrait'),person,index);
  $('mapProfileRole').textContent=index===0?'MAIN CONNECTION':`STRETCH POSSIBILITY ${index}`;
  $('mapProfileName').textContent=person.name;$('mapProfileDistrict').textContent=`${person.district||profile.district} · AFTER DARK`;
  $('mapProfileBio').textContent=person.name==='Leslie'?'Leslie is 44, divorced and a solicitor who has made partner at her firm. Composed in daylight, she becomes warmer, wittier and more conspiratorial after the case files close.':'A private companion shaped around the temperament and contradictions in your description.';
  $('mapProfileInterests').textContent=`LIKES · ${person.interests}`;
  $('openSelectedChannel').textContent=`Open ${person.name}’s channel`;
}
function renderConnectionMap(){
  profile.roster.forEach((person,index)=>{
    setCompanionPortrait($(`mapPortrait${index}`),person,index);$(`mapName${index}`).textContent=`${person.name} · ${index===0?'MAIN':`STRETCH ${index}`}`;$(`mapDistrict${index}`).textContent=person.district||profile.district;
  });
  selectMapPartner(0);$('setupScreen').hidden=true;$('chatPanel').hidden=true;$('connectionMap').hidden=false;
}
function showConnectionMap(){
  if(conversationSession)saveRelationship();
  selectedMapIndex=profile.activeIndex||0;profile.roster.forEach((person,index)=>{setCompanionPortrait($(`mapPortrait${index}`),person,index);});
  selectMapPartner(selectedMapIndex);$('chatPanel').hidden=true;$('connectionMap').hidden=false;window.scrollTo({top:0,behavior:'smooth'});
}

function activatePartner(index,initial=false){
  if(!initial&&conversationSession)saveRelationship();
  const person=profile.roster[index];profile.activeIndex=index;profile.name=person.name;profile.traits=person.traits;profile.interests=person.interests;profile.opening=person.opening;profile.district=person.district||profile.district;
  selected=profile.shell=shellFor(profile.role);conversationSession=AnonyConversation.create(profile);
  conversationSession.facts.district=profile.district;conversationSession.facts.aboutPatron=profile.aboutYou.slice(0,100);
  const relationship=readRelationship();memories=relationship.memories;conversationSession.meetings=relationship.meetings;conversationSession.lastSeen=relationship.lastSeen;saveRelationship();renderMemories();
  $('setupScreen').hidden=true;$('connectionMap').hidden=true;$('chatPanel').hidden=false;$('messages').replaceChildren();
  $('liveRole').textContent=`${profile.role.toUpperCase()} / ${index===0?'MAIN':'STRETCH '+index}`;
  $('liveName').textContent=profile.name;$('liveTraits').textContent=profile.traits;$('conversationTitle').textContent=profile.name;
  setCompanionPortrait($('livePortrait'),person,index);
  const returning=profile.name==='Leslie'
    ?`Hey you, back again so soon? I’m soo pleased. Come here—I’ve been saving my best mood for you.`
    :`Hey, you’re back. Come in and tell me what sort of evening you need.`;
  const opening=relationship.meetings>1?returning:profile.opening;
  transcript=[{role:'assistant',content:opening}];addBubble(profile.name,opening,'mouse');renderRoster();
  if($('settingsDialog').open)$('settingsDialog').close();$('messageInput').focus();
}

$('quickStartForm').addEventListener('submit',async event=>{
  event.preventDefault();const data=new FormData(event.currentTarget);
  const button=event.currentTarget.querySelector('.start-button'),original=button.textContent;button.disabled=true;button.textContent='MAKING THE CONNECTION…';$('setupError').hidden=true;
  const aboutYou=data.get('aboutYou').trim(),aboutPartner=data.get('aboutPartner').trim();const created=await AnonyAI.create({aboutYou,aboutPartner});
  if(!created||created.error){$('setupError').textContent=(created&&created.error)||'Companion creation is unavailable';$('setupError').hidden=false;button.disabled=false;button.textContent=original;return;}
  profile={patron:created.patronName,role:created.role,district:created.district,aboutYou,aboutPartner,roster:[created.main,...created.stretches],activeIndex:0,tone:'warm',limits:'',memory:true,pictures:true,shell:shellFor(created.role)};
  remaining=MONTHLY_MESSAGES;syncQuota();
  renderConnectionMap();button.disabled=false;button.textContent=original;
});

document.querySelectorAll('[data-map-index]').forEach(button=>button.addEventListener('click',()=>selectMapPartner(Number(button.dataset.mapIndex))));
$('openSelectedChannel').addEventListener('click',()=>activatePartner(selectedMapIndex,true));
$('openConnectionMap').addEventListener('click',showConnectionMap);

$('composer').addEventListener('submit',event=>{
  event.preventDefault();const input=$('messageInput'),text=input.value.trim();if(!text||remaining<1)return;
  transcript.push({role:'user',content:text});addBubble('YOU',text,'user');input.value='';remaining-=1;syncQuota();rememberNaturally(text);
  AnonyConversation.observe(conversationSession,text);
  const requestsPicture=/\b(picture|photo|image|portrait|show me|let me see|send me)\b/i.test(text);
  if(/no (more )?(pictures|photos|images)|words only/i.test(text))profile.pictures=false;
  if(requestsPicture){profile.pictures=true;pictureCue=text.slice(0,120);}
  const typing=addTyping(),delay=Math.min(950,420+text.length*7);
  setTimeout(async()=>{try{const reply=await companionReply(text);typing.remove();transcript.push({role:'assistant',content:reply});addBubble(profile.name,reply,'mouse');if(profile.pictures&&(requestsPicture||[4,8,12].includes(sentCount())))addPicture(requestsPicture?'requested in conversation':'a moment that grew from the conversation');if(remaining<1)addBubble('MONTHLY ALLOWANCE','Your 1,000 included messages are used. Nothing else will be charged; access resumes with a month you explicitly choose to purchase.','system');}catch(error){typing.remove();remaining+=1;syncQuota();addBubble('CONNECTION',`${error.message}. This failed message was returned to your allowance.`,'system');}},delay);
});

$('openMemory').addEventListener('click',()=>{renderMemories();if($('settingsDialog').open)$('settingsDialog').close();$('memoryDialog').showModal();});
$('clearMemory').addEventListener('click',()=>{memories=[];localStorage.removeItem(memoryKey());renderMemories();});
$('openSettings').addEventListener('click',()=>{$('settingsTone').value=profile.tone;$('settingsLimits').value=profile.limits;$('settingsMemory').checked=profile.memory;$('settingsPictures').checked=profile.pictures;$('settingsDialog').showModal();});
$('saveSettings').addEventListener('click',()=>{profile.tone=$('settingsTone').value;profile.limits=$('settingsLimits').value.trim();profile.memory=$('settingsMemory').checked;profile.pictures=$('settingsPictures').checked;$('settingsDialog').close();});
document.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>$(button.dataset.close).close()));
renderMemories();
syncQuota();
