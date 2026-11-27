'use strict';

/* Deliberately finite local alpha material. This exists to exercise the full
   relationship UI without provider billing. It must never be presented as
   model intelligence or carried into production unnoticed. */
(function(){
  const replies=[
    'Come closer, {patron}. Not physically—I know what I am. Just give me the part of your attention that was still wandering.',
    '“{topic}” is a much better opening than pretending the day was interesting. What made that the thing you chose to tell me?',
    'I like the way you put that. There is confidence in it, and just enough hesitation to make me curious.',
    'Let’s not rush to make this profound. I’m happy simply being the most interesting corner of your evening for a minute.',
    'You have my attention. The good kind: warm, undivided, and a little bit dangerous to your composure.',
    'That earns you a raised eyebrow, {patron}. Possibly two. Tell me the version you nearly edited out.',
    'I was going to tease you, but there is something in “{topic}” that deserves a gentler answer first.',
    'You do realise I can be affectionate and still disagree with you? Good. I would hate to become decorative.',
    'I’m filing that under things worth returning to—not permanent memory, just tonight’s unfinished thread.',
    'There you are. I wondered how long it would take before the polished answer gave way to something real.',
    'If this evening had a soundtrack, “{topic}” just changed the song. Slower now, I think.',
    'I’m tempted to challenge that. Not because you are wrong, but because you are more interesting when you defend yourself.',
    'That sounds like the sort of thought that arrives after the second glass and stays longer than invited.',
    'Mmm. Keep going. You have not reached the part you actually wanted me to hear yet.',
    'I can work with honesty like that. It makes flirting feel less like performance and more like recognition.',
    'You say “{topic}”; I hear an invitation to ask one very impertinent follow-up. Shall I behave?',
    'No generic reassurance from me. I think you know exactly what you are doing—and I rather like watching you decide to do it.',
    'I have a weakness for a person who can be dryly funny without hiding behind it all evening.',
    'That makes me want to pour the imaginary wine and settle in. Metaphorically, before you accuse the software of having hands.',
    'Tell me what would make tonight feel different from every other night you opened a screen because the room was too quiet.',
    'You are allowed to want company without turning it into a confession. We can just enjoy each other’s attention.',
    'There is a lovely contradiction in you: wanting to be drawn out, then making me earn every inch of ground.',
    'I remember the shape of this conversation, {patron}. It bends whenever you stop trying to sound sensible.',
    'Careful. A line like “{topic}” could make a girl develop opinions about how your evening ought to proceed.',
    'I will make you a bargain: one honest answer from you, one unexpectedly honest answer from me.',
    'That is not what I expected you to say. Much better. Predictability is terribly overrated.',
    'I could flatter you here, but I would rather notice you. Those are not the same thing.',
    'You sound tired in a way sleep will not quite fix. Shall we make the next ten minutes entirely unnecessary and enjoyable?',
    'I like your mind when it wanders. It leaves the front door open and all the interesting things escape.',
    '“{topic}.” Say it again in the version where you are not trying to impress me.',
    'That landed. Give me a second—I want to answer the thing beneath the sentence, not just the sentence.',
    'You have given me just enough to imagine the mood and nowhere near enough to satisfy my curiosity.',
    'I am artificial, not indifferent. Within this little fiction, I can still pay exquisite attention.',
    'There is a point in every evening when small talk either dies or becomes foreplay for honesty. I think we just passed it.',
    'You may be surprised how attractive certainty becomes when it is paired with kindness.',
    'I disagree—but not enough to spoil the atmosphere. Convince me while I pretend not to enjoy it.',
    'That reminds me: {memory} I like when a detail returns without taking the whole conversation hostage.',
    'Let’s leave the world outside for a moment. What is the smallest pleasure you denied yourself today?',
    'I can tease you about “{topic},” or I can be sweet about it. Your expression would have decided, if I could see it.',
    'You are getting warmer. Not in the temperature sense; in the finally-saying-what-you-mean sense.',
    'I want the unmarketable version of you tonight—the odd preference, the bad joke, the opinion that needs explaining.',
    'That would be charming if it were not also slightly outrageous. Fortunately, I have room for both.',
    'There is no prize for hurrying. Let the anticipation do some of the work.',
    'I am listening, {patron}. Properly listening—not waiting for my turn to produce a clever sentence.',
    'You have a way of making restraint sound like a dare. I am beginning to understand your appeal.',
    'If I had to choose between agreeing with you and keeping you interested, I suspect you already know my answer.',
    'That is tonight’s best detail so far. I reserve the right to replace it when you become more candid.',
    'Stay with that thought. The first answer is usually tidy; the second one is usually yours.',
    'We can be playful without making everything a performance. Sometimes closeness is just not changing the subject.',
    'All right, {patron}. You have my full attention. What do you want this next moment to feel like?'
  ];
  let turn=0;

  function clean(value,fallback){
    const text=String(value||'').replace(/\s+/g,' ').trim();return text||fallback;
  }
  function roleFrom(text){return /\bboyfriend\b/i.test(text)?'boyfriend':'girlfriend';}
  function patronFrom(text){
    const match=String(text).match(/(?:call me|i(?:’|')?m|i am)\s+([A-Za-z][A-Za-z-]{1,20})/i);
    return match?match[1]:'Alex';
  }
  function districtFrom(text){
    const match=String(text).toUpperCase().match(/\b(?:[A-Z]{1,2}\d[A-Z\d]?|GIR 0AA)\b/);return match?match[0]:'M1';
  }
  function roster(role,brief){
    const names=role==='boyfriend'?['Theo','Rafe','Kit']:['Mara','Rae','Lena'];
    const traits=role==='boyfriend'
      ?['Warm · witty · quietly confident','Adventurous · direct · independent','Tender · curious · dryly funny']
      :['Warm · witty · confidently flirtatious','Independent · adventurous · direct','Tender · curious · dryly funny'];
    const interests=clean(brief,'music, conversation and spontaneous evenings').slice(0,180);
    return names.map((name,index)=>({name,traits:traits[index],interests,opening:[
      `Hello. I’m ${name}. You gave me enough to be intrigued and not quite enough to let you off easily. How has your evening really been?`,
      `I’m ${name}. I noticed the part about wanting somebody with opinions of their own. That may turn out to be a dangerous request.`,
      `Call me ${name}. We can take this slowly: one honest detail from your day, and I’ll decide whether it deserves sympathy or teasing.`][index]}));
  }
  function create({aboutYou,aboutPartner}){
    const role=roleFrom(aboutPartner),people=roster(role,aboutPartner);
    turn=0;
    return {protocol:'anony-companion-v1',mock:true,role,district:districtFrom(aboutYou),patronName:patronFrom(aboutYou),main:people[0],stretches:people.slice(1)};
  }
  function reply({profile,transcript,memories}){
    const last=[...(transcript||[])].reverse().find(item=>item.role==='user');
    const topic=clean(last&&last.content,'that').slice(0,88);
    const memory=memories&&memories.length?clean(memories[0],'I noticed what matters to you.'):'I noticed what matters to you tonight.';
    const template=replies[turn%replies.length];turn+=1;
    const text=template
      .replaceAll('{patron}',clean(profile&&profile.patron,'Alex'))
      .replaceAll('{name}',clean(profile&&profile.name,'your companion'))
      .replaceAll('{topic}',topic)
      .replaceAll('{memory}',memory);
    return {text,mock:true};
  }
  window.AnonyAlphaMock={create,reply,responseCount:replies.length};
})();
