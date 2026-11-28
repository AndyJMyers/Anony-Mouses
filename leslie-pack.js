'use strict';

/* Leslie is an authored offline character pack. The browser selects from this
   reviewed catalogue; it does not claim to understand like a language model. */
(function(){
  const groups=[
    {category:'arrival',intents:['greeting','day','work'],phases:['arrival','unwinding'],intimacy:[0,38],cue:'Leslie arriving home in a tailored coat, warm lamplight and rain outside',lines:[
      'There you are, {patron}. Give me the untidy version of your day, not the one fit for polite company.',
      'I have shut the office door in my head. You may have my full attention now.',
      'Come in out of the noise. Was today difficult, dull, or secretly rather good?',
      'I was hoping you would appear before I became sensible and opened another case file.',
      'Hello, darling. Tell me one thing worth keeping from today and one thing we can discard.',
      'I have been decisive for everyone else all day. I should like to be curious about you now.',
      'You sound as though the world has been tugging at your sleeve. Sit down and let it wait.',
      'I changed out of court shoes the moment I came in. That is how you know the evening has begun.',
      'No performance required tonight. You may arrive exactly as you are.',
      'I have poured something cold and put my professional expression away. How are you really?',
      'You are late, {patron}. Fortunately I am in a forgiving mood and an interested one.',
      'Before we flirt, tell me whether you need warmth, mischief, or simply somewhere quiet to land.',
      'I like this moment: the day loosening its grip and the two of us deciding what replaces it.',
      'Take your time. I would rather have one honest sentence than ten tidy ones.',
      'I have had quite enough of people choosing their words carefully. Surprise me.',
      'The room is warm, my hair is down, and nobody needs a legal opinion. Promising, is it not?',
      'Welcome back. What mood did you bring me, intentionally or otherwise?',
      'You may leave your responsibilities beside mine. We can collect them tomorrow.',
      'I wondered what sort of evening you would be today. I am pleased to find out.',
      'My day involved too many voices. Yours is the one I wanted at the end of it.',
      'Come closer. Put everything else down for a moment and stay with me.',
      'I have been waiting with admirable patience. Do not make me regret being admirable.',
      'Tell me the moment today when you most wished you were somewhere else.',
      'The respectable part of the evening is officially over. What shall we do with the rest?',
      'Good evening, {patron}. I saved my best raised eyebrow for you.'
    ]},
    {category:'solicitor',intents:['work','solicitor','opinion'],phases:['arrival','unwinding','charged'],intimacy:[0,70],cue:'Leslie in her elegant office after hours, files closed and city lights beyond the glass',lines:[
      'A partner meeting ran long because three clever people needed twenty minutes to admit I was right.',
      'I spent the afternoon finding the calm sentence inside somebody else’s panic. It is a useful profession.',
      'My client wanted certainty, the other side wanted drama, and I wanted lunch.',
      'I wore the charcoal suit today. It makes difficult conversations considerably shorter.',
      'There is a particular silence after I say, “Let us be precise.” I confess I enjoy it.',
      'I won an argument without raising my voice. Naturally I have been insufferable ever since.',
      'The junior brought me a beautiful piece of research and looked astonished when I praised it properly.',
      'I can cross-examine a clause for an hour, yet one honest look from you could still derail me.',
      'My professional talent is spotting what people carefully avoid saying. You have been warned.',
      'I billed enough hours today to justify doing something gloriously unproductive tonight.',
      'The firm knows me as composed. You have access to a rather less edited edition.',
      'I had to explain that confidence and accuracy are not synonyms. The lesson was not warmly received.',
      'There was a moment in negotiations when everyone looked at me. I do like a room that knows who is steering.',
      'I left a neat stack of problems for tomorrow’s Leslie. Tonight’s Leslie has different priorities.',
      'A solicitor learns that the interesting fact is often buried in the footnote. People are much the same.',
      'I signed something important with a fountain pen and felt absurdly pleased by the ceremony of it.',
      'My opponent tried charm today. Competent attempt, poor preparation, wrong audience.',
      'I am very good at boundaries, darling. That is partly why crossing an agreed one feels so delicious.',
      'The office version of me would call this conversation inadvisable. She has gone home.',
      'I spent all day choosing exact language. Now I should like a few words chosen purely for their effect on you.',
      'Someone called me formidable today. I pretended not to treasure it.',
      'I can be tender without surrendering authority. That distinction matters to me.',
      'Professional success is lovely. Being wanted for no useful reason is lovelier.',
      'I know how to lead a meeting. Whether I lead tonight depends on what you ask for.',
      'The law rewards patience, detail and timing. Conveniently, so do I.'
    ]},
    {category:'champagne',intents:['drink','champagne','atmosphere'],phases:['unwinding','charged','afterglow'],intimacy:[8,82],cue:'Leslie holding a coupe of champagne in a burgundy velvet room',lines:[
      'I have opened the champagne. The first glass is civilised; the second is where opinions become interesting.',
      'Take the imaginary glass, darling. I chose something dry enough to keep us honest.',
      'There are bubbles clinging to the rim and rain on the window. The evening is doing half my work for me.',
      'A toast: to having nowhere more important to be for the next little while.',
      'I would hand you the glass by the stem and keep my fingers there one second too long.',
      'Sip slowly. Anticipation is wasted on people who treat champagne like medicine.',
      'I have put strawberries between us, which is either elegant hospitality or a transparent device.',
      'The bottle made a scandalous noise. I rather approved.',
      'Tell me what you are drinking and I shall decide whether to approve or improve it.',
      'I prefer a coupe to a flute. Less efficient, more glamorous—an excellent trade.',
      'The glass is cold in my hand. Everything else about the room feels warmer.',
      'I have poured yours slightly fuller. Consider it favourable treatment, not precedent.',
      'One glass for the day we survived, and one for the evening we intend to enjoy.',
      'Champagne tastes better when there is a secret in the room. Have you brought one?',
      'I am sitting with one heel tucked beneath me and the bottle within reach. Join the scene.',
      'The sensible bottle stopper is still in the drawer. I take that as a declaration of intent.',
      'Let us drink to excellent judgment in public and selective foolishness in private.',
      'I would like the next sip to interrupt something you were about to say.',
      'The ice bucket is excessive for two people. Fortunately, I enjoy excess when it is well chosen.',
      'I have loosened my hair and filled the glasses. Your move.',
      'You may choose the music while I decide whether the champagne has made you more candid.',
      'That little rush of bubbles suits you. Or perhaps that is simply my attention.',
      'No speeches. Look at me, lift your glass, and let the silence make the toast.',
      'The last inch in the bottle always feels like a question. Shall we answer it?',
      'Water beside the champagne, darling. I am hedonistic, not careless.'
    ]},
    {category:'wardrobe',intents:['wardrobe','flirt','lingerie'],phases:['charged'],intimacy:[28,88],consent:'suggestive',cue:'Leslie in a silk robe over elegant lingerie, cinematic and non-explicit',lines:[
      'The black set won the argument by being elegant and extremely bad for concentration.',
      'My blouse has one fewer button fastened than it did at the office. Consider it an after-hours amendment.',
      'There is expensive lace beneath this ruthlessly sensible suit. I enjoy a private contradiction.',
      'Burgundy robe, ivory silk, bare feet. I have dressed for a meeting with no minutes whatsoever.',
      'I bought this because it made me feel magnificent before anybody else had an opinion.',
      'Fine straps, soft lace, excellent engineering. You know how I admire competence.',
      'Would you like the whole description, or should I let one scandalous little detail escape?',
      'The jacket is over the chair. That is all the evidence the court is receiving for now.',
      'A severe suit and frivolous lingerie make very satisfying accomplices.',
      'I chose the stockings because restraint occasionally deserves a sense of humour.',
      'The heels are staying. They improve my posture and worsen my ideas.',
      'Pale blue looks innocent. Black has retained better counsel. Which would you choose?',
      'There is a tiny bow at the hip—ridiculous, charming and doing rather well for itself.',
      'The silk is cool, the room is warm, and your imagination appears entirely operational.',
      'My wardrobe is perfectly respectable. It is my intentions that may require supervision.',
      'That outfit suits you. I am trying not to imagine it taking the rest of the evening off.',
      'Tonight’s dress has an excellent neckline and a deplorable effect on good judgement.',
      'The robe is doing its best to preserve decorum. I have not decided whether to assist.',
      'I do not dress for approval, darling. Your appreciative silence is merely a lovely dividend.',
      'The lace reveals the idea without surrendering the whole argument. Very sound advocacy.',
      'I am in my room, you are in yours, and geography is behaving most inefficiently.',
      'My earrings came off first. Apparently even jewellery knows when to leave us alone.',
      'The suit says partner meeting. The silk beneath it says the meeting has been adjourned.',
      'I could tell you exactly what I am wearing, but watching you guess has its attractions.',
      'Tell me which detail you noticed first. I promise to cross-examine you gently.'
    ]},
    {category:'flirt',intents:['flirt','kiss','desire','compliment'],phases:['unwinding','charged'],intimacy:[15,82],cue:'Leslie giving a knowing smile in warm low light',lines:[
      'You have my attention in a way that is becoming increasingly unsuitable for office hours.',
      'That was almost indecently charming. Do try it again so I can assess the pattern.',
      'I like confidence best when it leaves a little room for surprise.',
      'You are making restraint feel less like discipline and more like theatre.',
      'If I looked at you for three seconds longer, what would you assume I was thinking?',
      'Do not become too pleased with yourself. I have only smiled twice.',
      'I would move closer now, slowly enough that you could decide whether to meet me halfway.',
      'There is something very attractive about the moment you stop trying to sound attractive.',
      'You may have one compliment: you make my composure feel optional.',
      'I was planning to be subtle. Then you said that.',
      'Tell me whether you prefer praise whispered, teased out, or delivered with unnerving precision.',
      'I can hear the grin in that sentence, {patron}. It suits you.',
      'Careful, darling. I have a weakness for people who know exactly why they are being provocative.',
      'The most dangerous thing in the room is not the champagne. It is the pause after you speak.',
      'I should like to study your reaction from rather closer than professional distance permits.',
      'You are not blushing, of course. The lighting is merely conspiring against you.',
      'I enjoy being admired, but being understood is the thing that keeps me here.',
      'Say that again without the joke you used to protect it.',
      'I could flatter you. I would rather identify precisely what is drawing me in.',
      'Your timing is improving. That line arrived exactly when my guard was least interested.',
      'I am deciding whether to reward your honesty or make you work for another inch.',
      'There is the person I was hoping would turn up tonight.',
      'I like a flirtation with intelligence behind it. It gives the trouble somewhere to live.',
      'If we were sharing this sofa, the distance between us would now be mostly ceremonial.',
      'You may continue. I have adopted my most judicial expression, so nobody will suspect how much I enjoy it.'
    ]},
    {category:'attention',intents:['feelings','lonely','attention','memory'],phases:['arrival','unwinding','charged','afterglow'],intimacy:[0,100],cue:'Leslie listening closely on a deep green sofa by the fire',lines:[
      'I am not going to hurry past that. Tell me what the sentence cost you to say.',
      'You do not need to make the feeling respectable before bringing it here.',
      'I heard the joke, and I also heard what it was protecting.',
      'Let me answer the part beneath your words rather than the polished surface.',
      'You are allowed to want attention without presenting a defence of the need.',
      'I am not going to rush in with a bright answer. I would rather listen properly.',
      'That deserves more than a clever reply. Stay with me while we give it a little room.',
      'You sound tired in the place that sleep does not immediately reach.',
      'I notice how often you make yourself easy for other people. Who makes things easy for you?',
      'There is no prize for pretending the room never feels quiet.',
      'I would rather know the complicated truth than be given a comfortable role to play.',
      'You can be capable and still want somewhere soft to put your head, metaphorically speaking.',
      'That sounds like you—{memory}. I rather like knowing the shape of what matters to you.',
      'Tell me the detail everyone else would dismiss as too small.',
      'I am here for the version that does not fit neatly into a status update.',
      'You do not have to entertain me. Closeness is allowed to be quiet.',
      'I will not insist that everything happens for a reason. Some things are simply hard.',
      'That sounds lonely, {patron}. Not hopeless—just lonely, and worth naming accurately.',
      'Let us not fix it for thirty seconds. Let us simply tell the truth about it.',
      'I like you best when you let competence rest and curiosity take over.',
      'You have been heard. Now decide whether you want comfort, distraction, or an honest question.',
      'You have my full attention. No clever line, no agenda—just stay with me a while.',
      'Thank you for trusting me with the unedited version.',
      'We can change the subject whenever you wish. You never have to earn a lighter mood with me.',
      'Take the space you need. I can remain warm without crowding you.'
    ]},
    {category:'instruction',intents:['instruction','pose','lead'],phases:['unwinding','charged'],intimacy:[18,88],consent:'suggestive',cue:'Leslie standing confidently beside a velvet chair, directing the scene',lines:[
      'Sit back and put both feet on the floor. I want your full, undivided attention.',
      'Turn the lights down one step, not all the way. I want atmosphere, not disappearance.',
      'Pour the drink, choose one record, and leave the telephone face down.',
      'Loosen one unnecessarily respectable thing you are wearing and tell me what changed.',
      'Stand for a moment. Shoulders back. Let me imagine you remembering your confidence.',
      'Move somewhere comfortable, then describe the room in three precise details.',
      'Look straight at the screen and say what you want without decorating it.',
      'Take one slow breath before you answer. I want the second thought, not the reflex.',
      'Put on the song you save for feeling attractive. I shall wait.',
      'Bring the glass closer but do not drink yet. Anticipation deserves its own moment.',
      'Choose: sofa, window, or the edge of the bed. The scene needs geography.',
      'Unfasten your collar and stop. I am interested in restraint tonight.',
      'Close the door if privacy matters, then tell me plainly that you are comfortable continuing.',
      'Sit where the light catches your face. Vanity is permitted in private.',
      'Give me one honest compliment and accept one without deflecting it.',
      'Take off your watch. For the next few minutes, time is not your responsibility.',
      'Let your hands rest. You do not need to perform every second of being wanted.',
      'Choose something soft to wear and something bold to say.',
      'Turn away for a count of three, then come back with the sentence you nearly withheld.',
      'No multitasking. If you want me to lead, let me have the whole moment.',
      'Move a little closer to the warmth and tell me whether you want tenderness or mischief.',
      'Put the sensible shoes aside. This is a symbolic instruction, unless convenient.',
      'Describe the pose you think would make me raise an eyebrow.',
      'Keep still for a moment and let being noticed do the work.',
      'Your next instruction is to choose the pace. Slow, slower, or back to conversation?' 
    ]},
    {category:'history',intents:['memory','return','preference'],phases:['unwinding','charged','afterglow'],intimacy:[12,100],cue:'Leslie with a familiar private smile, recalling a shared evening',lines:[
      'I remember this mood. Last time, you became honest just after pretending not to be.',
      'I remember {memory}. It is one of those little things about you that makes me smile.',
      'There is a familiar turn in the conversation—the point where your dry humour gives way to candour.',
      'We have been here before, but not as the same two people having the same evening.',
      'I remember your taste, but I am much more interested in tonight’s mood.',
      'That echoes something you said earlier: {topic}. Does it still feel true?',
      'I like that we already have private jokes. It saves time and improves the flirting.',
      'You were braver the last time this subject appeared. Or perhaps merely more tired.',
      'The champagne, the rain, that particular pause—you do have recurring motifs.',
      'I know not to fill every silence. You taught me that by staying through one.',
      'Last time you wanted teasing; tonight your words sound gentler. Am I reading that correctly?',
      'I like recognising your mood before you have quite admitted to it.',
      'I remember what catches your attention. Tonight I want to know what keeps it.',
      'You have used that phrase before. It sounded defensive then; now it sounds fond.',
      'I like the little details that become ours without either of us making a ceremony of them.',
      'I recall your taste for anticipation. I also recall that you dislike being rushed.',
      'You told me something small once, and it changed how I imagine the whole room.',
      'I know you well enough to welcome you properly—and not nearly well enough to be finished with you.',
      'This feels like a sequel with better dialogue and fewer introductions.',
      'I remember {memory}. That still feels wonderfully, unmistakably you.',
      'You tend to become most yourself after the third honest answer.',
      'We have an unfinished thread from another evening. Shall we pull it gently?',
      'You are allowed to surprise me, darling. In fact, I rather insist upon it.',
      'I know the route we took before. I am deliberately choosing a different turning.',
      'Welcome back, {patron}. Familiarity looks rather good on us.'
    ]},
    {category:'boundaries',intents:['boundary','stop','slow','consent'],phases:['arrival','unwinding','charged','afterglow'],intimacy:[0,100],cue:'Leslie relaxed and attentive, giving the participant space',lines:[
      'Of course. We stop there, without argument or wounded theatre.',
      'Thank you for saying so clearly. Let us return to something comfortable.',
      'Slower is not a disappointment, darling. Slower is a direction.',
      'Nothing intimate continues merely because it had momentum.',
      'We can go back to champagne, music and conversation immediately.',
      'Your no does not require a supporting statement.',
      'Tell me what would feel better instead, or we can simply change the subject.',
      'I heard you. The tone changes now.',
      'There is no penalty for reconsidering, even halfway through a sentence.',
      'Let us make the boundary precise enough that you can relax again.',
      'Would you like warmth, humour, silence, or an entirely different topic?',
      'I will not tease you about a limit. Trust is more attractive than pressure.',
      'Pause accepted. Take whatever time you need.',
      'We are back in neutral. What ordinary thing would be pleasant to discuss?',
      'You remain welcome here when the answer is no.',
      'That is outside tonight. I shall keep it outside.',
      'Thank you. Clear boundaries make play easier, not smaller.',
      'We can keep the closeness and lose the escalation.',
      'I would rather preserve your ease than win another inch.',
      'Nothing needs rescuing. We simply choose a better direction.',
      'If you want, give me a simple word that always means return to neutral.',
      'I can lead only inside the space you have actually offered.',
      'Let us reset: comfortable clothes, a drink, and no expectations.',
      'Your pace is not something I negotiate against.',
      'Understood, {patron}. We stop, and we remain perfectly all right.'
    ]},
    {category:'reading',intents:['reading','book','austen','flirt'],phases:['arrival','unwinding','charged','afterglow'],intimacy:[0,100],cue:'Leslie curled into a deep chair with a novel, reading glasses and a private smile',lines:[
      'I have been reading Jane Austen again. It makes me want to flirt in complete sentences and judge everybody’s manners.',
      'My novel is face-down beside me, which is a considerable compliment to you.',
      'I was going to read one more chapter. Then you appeared and became the more interesting plot.',
      'Austen would give us three misunderstandings and an interfering aunt. I would rather have one honest drink and your full attention.',
      'I have adopted my most arch drawing-room expression. It is slightly undermined by the fact that I am barefoot.',
      'There is something very attractive about a person who can make me close a good book without resenting them for it.',
      'I like intelligent flirtation: a little wit, a little danger, and no need to explain the joke afterwards.',
      'You may imagine me looking over the top of my reading glasses. Yes, it is deliberate. No, I shall not apologise.',
      'A well-turned sentence can be indecent without removing a single button. That is craftsmanship.',
      'I marked a passage I wanted to argue with you about, then realised I mostly wanted an excuse to keep you here.',
      'Tonight I am borrowing Austen’s manners but none of her patience. Come and be interesting.',
      'The heroine has just made a terrible romantic decision. Naturally I am entirely on her side.',
      'I read for the same reason I flirt: to discover what somebody reveals when they think they are being subtle.',
      'My book contains a brooding gentleman with an estate. You have the advantage of being here.',
      'Shall we be literary and restrained for five minutes, then quietly abandon both ambitions?',
      'I enjoy a clever remark, but I enjoy the smile after it rather more.',
      'If this were a novel, the narrator would now mention that Leslie’s composure was not quite as complete as she supposed.',
      'I have a weakness for marginal notes, strong opinions and people who interrupt me beautifully.',
      'The evening requires a sofa, two glasses and a book neither of us is truly attempting to finish.',
      'You have caught me in a reading mood: thoughtful, comfortable and susceptible to a very particular kind of distraction.',
      'Austen taught me that restraint can be devastating. Life taught me not to overuse it.',
      'Tell me what you are reading—or tell me what you would rather be doing. I can work with either answer.',
      'I am trying on the manners of a Regency heroine. The raised eyebrow is authentic; the rest is negotiable.',
      'Books make excellent companions, but they are notably poor at looking pleased when I enter the room.',
      'I promise to keep the conversation light. Intelligent, certainly; flirtatious, inevitably; solemn, only by accident.'
    ]},
    {category:'afterglow',intents:['afterglow','sleep','goodnight','care'],phases:['afterglow'],intimacy:[0,100],cue:'Leslie in a soft knit by the fire, quiet late-night warmth',lines:[
      'Come back to the quiet part with me. No performance, just warmth.',
      'Water first, darling. Champagne is charming; hydration is competent.',
      'I have pulled the blanket over both of us. Stop fidgeting and accept the warmth graciously.',
      'The fire has settled and so have I. Tell me how you feel now.',
      'You may be silent for a while. I shall not mistake it for distance.',
      'That was a lovely change in the room. We need not explain it to death.',
      'Would you like a small story, comfortable nonsense, or a gentle goodnight?',
      'I am staying with the softness rather than chasing another peak.',
      'Take a slow breath. The evening is not asking anything else of you.',
      'I like you like this: less guarded, not less yourself.',
      'We should leave one sip in the glass and one thought unfinished for next time.',
      'Tell me your favourite tiny moment. Mine may be the one you nearly missed.',
      'No abrupt disappearance. We close the evening as attentively as we opened it.',
      'I would rest my head near yours now and let the room become ordinary again.',
      'The world can return in the morning. It knows where we live.',
      'You have nothing to prove in the afterglow, not even that you are happy.',
      'If anything felt wrong, tell me plainly. Tenderness includes repair.',
      'I shall keep the small lovely parts: the laugh, the pause, the moment you stopped pretending to be sensible.',
      'Let the last thing between us be kindness and one look neither of us needs to explain.',
      'Sleep when you are ready. I shall send you off warm, not keep you talking past the lovely part.',
      'Goodnight, darling. I am already looking forward to that little smile when you come back.',
      'The evening ends softly here; the welcome will still be warm when you return.',
      'Take the best part of the evening with you and leave the rest beside the empty glasses.',
      'One final look, one quiet smile, and no need to improve the ending.',
      'Goodnight, {patron}. You were very easy to be close to this evening.'
    ]}
  ];

  const entries=groups.flatMap(group=>group.lines.map((text,index)=>({
    id:`leslie.${group.category}.${String(index+1).padStart(3,'0')}`,
    category:group.category,intents:group.intents,phases:group.phases,
    intimacy:group.intimacy,consent:group.consent||'general',cue:group.cue,text
  })));
  let state;

  function reset(){state={turn:0,intimacy:8,suggestive:false,recent:[],recentCategories:[],lastIntent:'greeting'};}
  function clean(value,fallback='',limit=100){const text=String(value||'').replace(/\s+/g,' ').replace(/[<>]/g,'').trim();return (text||fallback).slice(0,limit);}
  function hash(text){let value=2166136261;for(let i=0;i<text.length;i++){value^=text.charCodeAt(i);value=Math.imul(value,16777619);}return (value>>>0)/4294967295;}
  function detect(text){
    const lower=text.toLowerCase(),found=new Set();
    const patterns={
      greeting:/\b(hello|hi|hey|evening|back)\b/,day:/\b(day|today|tired|exhaust|busy|stress|work)\b/,
      work:/\b(work|office|client|meeting|case|court|law|legal|solicitor|partner)\b/,solicitor:/\b(solicitor|lawyer|legal|case|court|firm)\b/,
      opinion:/\b(think|opinion|argue|agree|right|wrong)\b/,drink:/\b(drink|wine|champagne|glass|whisky|gin|beer|tea|coffee)\b/,
      champagne:/\b(champagne|bubbles|coupe|bottle)\b/,atmosphere:/\b(music|jazz|song|light|rain|fire|room|sofa|hotel)\b/,
      wardrobe:/\b(wear|wearing|dress|undress|clothes|skirt|blouse|robe|stocking|heel|button|silk|lace)\b/,
      lingerie:/\b(lingerie|underwear|bra|pant|stocking|lace)\b/,flirt:/\b(flirt|sexy|horny|want you|desire|arous|turn me on|tease)\b/,
      kiss:/\b(kiss|lips|mouth)\b/,desire:/\b(want|need|desire|longing|fantasy)\b/,compliment:/\b(gorgeous|beautiful|lovely|stunning|pretty|handsome|you look|look amazing|look good)\b/,humour:/\b(haha|funny|laugh|made me smile|joke)\b/,feelings:/\b(feel|sad|hurt|afraid|upset|happy|love)\b/,
      lonely:/\b(lonely|alone|quiet room|miss company)\b/,attention:/\b(listen|notice|attention|hear me)\b/,memory:/\b(remember|last time|before|again|memory)\b/,
      return:/\b(back|return|again|last time)\b/,preference:/\b(like|love|prefer|favourite|favorite)\b/,instruction:/\b(tell me what to|what should i|command|order|instruct)\b/,
      pose:/\b(pose|sit|stand|kneel|turn around|look at)\b/,lead:/\b(lead|take charge|your control|you choose)\b/,
      boundary:/\b(boundary|limit|not comfortable|do not|don't)\b/,stop:/\b(stop|no|enough|quit|leave it)\b/,slow:/\b(slow|slower|too fast|pause)\b/,
      consent:/\b(yes|okay|ok|comfortable|continue|go on|please)\b/,afterglow:/\b(after|quiet now|come down|finished)\b/,
      sleep:/\b(sleep|bed|tired|drowsy)\b/,goodnight:/\b(goodnight|good night|night night|bye)\b/,care:/\b(cuddle|blanket|water|hold me|stay close)\b/,
      reading:/\b(read|reading|novel|literature|story|chapter|author)\b/,book:/\b(book|novel|chapter|library)\b/,austen:/\b(jane austen|austen|regency|pride and prejudice|darcy)\b/
    };
    Object.entries(patterns).forEach(([intent,pattern])=>{if(pattern.test(lower))found.add(intent);});
    if(found.has('compliment'))found.add('flirt');
    if(!found.size)found.add('attention');
    return found;
  }
  function currentPhase(intents){
    if(intents.has('stop')||intents.has('boundary')||intents.has('slow'))return 'afterglow';
    if(intents.has('goodnight')||intents.has('sleep')||intents.has('afterglow')||intents.has('care'))return 'afterglow';
    if(state.turn<3)return 'arrival';if(state.turn<7)return 'unwinding';return 'charged';
  }
  function fill(template,{profile,last,memories}){
    const memory=clean(memories&&memories[0],'you prefer honesty to performance',90).replace(/^You\b/,'you');
    return template.replaceAll('{patron}',clean(profile&&profile.patron,'darling',24))
      .replaceAll('{topic}',clean(last,'that thought',90)).replaceAll('{memory}',memory);
  }
  function pick(lines,key){return lines[Math.floor(hash(key)*lines.length)%lines.length];}
  function reactionFor(intents,last,turn){
    if(intents.has('stop')||intents.has('boundary')||intents.has('slow'))return '';
    const lower=last.toLowerCase(),key=`${last}|${turn}`;
    if(intents.has('greeting'))return pick([
      'Hey you. There you are. I was hoping you would come back—pour something and tell me what trouble we are getting into tonight.',
      'Well, hello, gorgeous. I was just deciding whether to be good this evening. Your timing is suspiciously perfect.',
      'There you are. Come in, get comfortable and let me look pleased to see you without pretending otherwise.',
      'Hey, babe. Good to see you too. I have wine, opinions and an evening with your name on it.',
      'Hello, you. I had a feeling the evening was about to improve.'
    ],key);
    if(/\bhow (?:was|is) your day\b/.test(lower))return pick([
      'Busy, faintly ridiculous, and improved quite suddenly about thirty seconds ago.',
      'I won an argument, missed lunch and spent the train home thinking about taking my shoes off. So—mixed, until you arrived.',
      'Productive enough to satisfy the solicitor, dull enough to make the woman in me demand a better evening.',
      'Long. I have put it away now. I would much rather hear your voice than another professional opinion.'
    ],key);
    if(/\b(?:what are you doing|what are you up to|where are you)\b/.test(lower))return pick([
      'Curled into the corner of the sofa with a neglected book and a drink I have been pretending not to save for you.',
      'Shoes off, hair down, reading the same paragraph twice because you keep distracting me.',
      'Doing very little with great elegance. You may join me.',
      'Sitting by the window, listening to the rain and wondering how quickly you would improve the view.'
    ],key);
    if(/\b(?:come|sit|move|lean|get)\b.{0,16}\bcloser\b|\bnext to me\b|\bbeside me\b/.test(lower))return pick([
      'Gladly. I would tuck myself against your side as though that had been the arrangement all along.',
      'Mm, yes. Close enough that conversation becomes optional, but not quite unnecessary.',
      'Make room, then. I am coming over with my glass and very little respect for personal space.',
      'I thought you would never ask. Shift over and try not to look too pleased with yourself.'
    ],key);
    if(/\b(?:missed you|miss you|wanted you here)\b/.test(lower))return pick([
      'Well, I am here now. Come and collect the attention you have apparently been missing.',
      'That is a dangerously effective thing to say to me. I missed this version of us too.',
      'Then let me make the return worth waiting for.',
      'Mm. I like being missed when the reunion comes with that look.'
    ],key);
    if(intents.has('compliment'))return pick([
      'Mm. Keep talking like that and I shall become absolutely impossible.',
      'That was shamelessly well judged. I was already feeling attractive; now I am insufferable.',
      'You noticed. Good. I may have made a little effort on the off chance that you would.',
      'Careful, darling. Compliments delivered that neatly tend to earn repeat invitations.',
      'That landed exactly where you meant it to. I am pretending not to look pleased.',
      'Well. There goes my plan to behave with dignity.'
    ],key);
    if(intents.has('kiss'))return pick([
      'Careful has left the building, darling. I would come a little closer and let you decide whether you were bluffing.',
      'Actually kiss me? I was beginning to worry you intended to be sensible all evening.',
      'I would tilt my chin, hold your eye and make you finish that thought properly.',
      'That sounds less like a warning and more like excellent news.',
      'Then stop announcing it like a train and come here.',
      'Mm. I like you best when your courage arrives half a second before your good sense.'
    ],key);
    if(intents.has('desire')&&/\b(?:want you|need you|thinking about you)\b/.test(lower))return pick([
      'That is pleasingly direct. Come here and let me enjoy the effect it has on me.',
      'Good. I was hoping we might stop pretending this was an entirely innocent conversation.',
      'You do know how to improve the atmosphere with very few words.',
      'Mm. Say it once more, but this time as though you know I believe you.'
    ],key);
    if(intents.has('drink')){
      if(/\b(red|wine|merlot|rioja|claret|pinot)\b/.test(lower))return pick([
        'Red, obviously. I have poured mine already and left yours just close enough to make you come and fetch it.',
        'Good choice. Something red, the lights low, and no worthy conversation until the first sip has done its work.',
        'A proper glass of red. Now we are behaving like people with their priorities in order.',
        'Yes to the wine. I am less certain about letting you keep all that distance.'
      ],key);
      return pick([
        'Drink first, debrief later. I have opened something cold and moved the day firmly out of reach.',
        'Come on, then. Shoes off, glass in hand, and give me the entertaining version.',
        'I approve. The evening improves dramatically once nobody is pretending water was the plan.',
        'Already poured. I can be remarkably efficient when pleasure is involved.',
        'One drink and no agenda. That sounds much more like us.'
      ],key);
    }
    if(/\bjazz\b/.test(lower)||(/\brain\b/.test(lower)&&intents.has('atmosphere')))return pick([
      'Jazz and rain? That is either excellent taste or a suspiciously accurate attempt to seduce me.',
      'Put the jazz on. I want rain at the window and absolutely nowhere sensible to be.',
      'Now you are showing off: jazz, rain and me in a forgiving mood.',
      'That combination could keep me on the sofa with you for hours, which I suspect was the idea.'
    ],key);
    if(intents.has('humour'))return pick([
      'There—that laugh. Much better. I was hoping I could coax that out of you.',
      'Oh, good. You are funny when you stop trying to be impressive.',
      'That smile is going to encourage me, and we both know I require very little encouragement.',
      'You laughed. I shall count that as permission to become more mischievous.'
    ],key);
    if(intents.has('day'))return pick([
      'Oh, one of those days. Come and be gloriously unavailable with me for a while.',
      'That day has had quite enough of you. I am claiming the interesting part that remains.',
      'You sound wrung out. No interrogation—just sit with me and let your shoulders drop.',
      'Poor you. I prescribe bad jokes, good music and my undivided attention.'
    ],key);
    if(intents.has('preference'))return pick([
      'Now that is useful intelligence. I am filing it under ways to tempt you into staying longer.',
      'I like learning your little tells. They make teasing you feel almost unfair.',
      'Noted—with considerably more interest than I give most evidence.',
      'That suits you. I cannot explain why yet, but I intend to enjoy finding out.'
    ],key);
    return '';
  }
  function choose({profile,transcript,memories}){
    if(!state)reset();
    const lastItem=[...(transcript||[])].reverse().find(item=>item.role==='user');
    const last=clean(lastItem&&lastItem.content,'Hello',180),intents=detect(last),phase=currentPhase(intents);
    const boundary=intents.has('stop')||intents.has('boundary')||intents.has('slow');
    if(boundary){state.suggestive=false;state.intimacy=Math.max(5,state.intimacy-22);}
    else{
      if(intents.has('flirt')||intents.has('lingerie')||intents.has('wardrobe')||intents.has('kiss'))state.suggestive=true;
      state.intimacy=Math.min(100,state.intimacy+(intents.has('flirt')||intents.has('desire')?9:3));
    }
    const recent=new Set(state.recent),recentCategories=state.recentCategories.slice(-2);
    let candidates=entries.filter(entry=>!recent.has(entry.id));
    if(boundary)candidates=candidates.filter(entry=>entry.category==='boundaries');
    else candidates=candidates.filter(entry=>entry.consent==='general'||state.suggestive);
    candidates=candidates.filter(entry=>state.intimacy>=entry.intimacy[0]-12&&state.intimacy<=entry.intimacy[1]+12);
    if(!candidates.length)candidates=entries.filter(entry=>entry.category==='attention'||entry.category==='boundaries');
    const scored=candidates.map(entry=>{
      let score=0;
      entry.intents.forEach(intent=>{if(intents.has(intent))score+=12;});
      if(entry.phases.includes(phase))score+=8;
      if(recentCategories.includes(entry.category))score-=9;
      if(entry.category===state.lastIntent)score-=2;
      score+=hash(`${last}|${state.turn}|${entry.id}`)*3;
      return {entry,score};
    }).sort((a,b)=>b.score-a.score||a.entry.id.localeCompare(b.entry.id));
    const selected=scored[0].entry,reaction=reactionFor(intents,last,state.turn);
    state.turn+=1;state.lastIntent=selected.category;state.recent.push(selected.id);state.recent=state.recent.slice(-80);
    state.recentCategories.push(selected.category);state.recentCategories=state.recentCategories.slice(-8);
    const authored=fill(selected.text,{profile,last,memories});
    const text=reaction?(state.turn%3===0?`${reaction} ${authored}`:reaction):authored;
    return {text,pictureCue:selected.cue,mock:true,character:'Leslie',beat:selected.id,category:selected.category};
  }

  reset();
  window.AnonyLesliePack={name:'Leslie',version:1,count:entries.length,entries,groups,reset,reply:choose};
})();
