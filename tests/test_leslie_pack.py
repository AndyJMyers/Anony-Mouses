import json
import shutil
import subprocess
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
NODE = shutil.which("node")


@unittest.skipUnless(NODE, "Node.js is required for browser-pack tests")
class LesliePackTests(unittest.TestCase):
    def run_pack(self, body):
        script = f"""
global.window=global;
require('./leslie-pack.js');
require('./alpha-mock.js');
{body}
"""
        completed = subprocess.run(
            [NODE, "-e", script], cwd=ROOT, check=True, text=True,
            capture_output=True, timeout=15
        )
        return json.loads(completed.stdout)

    def test_pack_has_275_unique_reviewable_beats(self):
        result = self.run_pack("""
const ids=AnonyLesliePack.entries.map(item=>item.id);
const categories=Object.fromEntries(AnonyLesliePack.groups.map(group=>[group.category,group.lines.length]));
console.log(JSON.stringify({count:AnonyLesliePack.count,unique:new Set(ids).size,categories}));
""")
        self.assertEqual(result["count"], 275)
        self.assertEqual(result["unique"], 275)
        self.assertEqual(len(result["categories"]), 11)
        self.assertTrue(all(count == 25 for count in result["categories"].values()))

    def test_leslie_is_main_girlfriend_and_routes_by_context(self):
        result = self.run_pack("""
const created=AnonyAlphaMock.create({aboutYou:'Call me Andy M1',aboutPartner:'girlfriend'});
const profile={...created,patron:created.patronName,name:created.main.name};let transcript=[];
function say(text){transcript.push({role:'user',content:text});const reply=AnonyAlphaMock.reply({profile,transcript,memories:['I like jazz']});transcript.push({role:'assistant',content:reply.text});return reply;}
const categories=[say('Tell me about your law firm').category,say('Champagne please').category,say('What lingerie did you choose?').category,say('Take the lead').category,say('I am reading Jane Austen').category,say('Stop, slow down').category,say('Goodnight').category];
console.log(JSON.stringify({main:created.main.name,categories}));
""")
        self.assertEqual(result["main"], "Leslie")
        self.assertEqual(result["categories"], [
            "solicitor", "champagne", "wardrobe", "instruction", "reading", "boundaries", "afterglow"
        ])

    def test_leslie_opens_like_a_date_not_a_profile(self):
        result = self.run_pack("""
const created=AnonyAlphaMock.create({aboutYou:'Call me Alex M1',aboutPartner:'girlfriend'});
console.log(JSON.stringify({opening:created.main.opening}));
""")
        self.assertTrue(result["opening"].startswith("Hey you."))
        self.assertNotIn("case files", result["opening"])

    def test_recent_window_prevents_short_cycle_repetition(self):
        result = self.run_pack("""
AnonyLesliePack.reset();const beats=[];let transcript=[];
const profile={name:'Leslie',patron:'Alex'};
for(let i=0;i<80;i++){transcript.push({role:'user',content:'Tell me something interesting about tonight '+i});const reply=AnonyLesliePack.reply({profile,transcript,memories:[]});beats.push(reply.beat);transcript.push({role:'assistant',content:reply.text});}
console.log(JSON.stringify({total:beats.length,unique:new Set(beats).size}));
""")
        self.assertEqual(result, {"total": 80, "unique": 80})

    def test_leslie_reacts_instead_of_interviewing(self):
        result = self.run_pack("""
AnonyLesliePack.reset();const profile={name:'Leslie',patron:'Alex'};let transcript=[];
function say(text){transcript.push({role:'user',content:text});const reply=AnonyLesliePack.reply({profile,transcript,memories:[]});transcript.push({role:'assistant',content:reply.text});return reply.text;}
const replies=[say('Long day. I need a drink.'),say('Red wine, obviously.'),say('You look gorgeous tonight.'),say('Careful, I might actually kiss you.'),say('I love jazz and rainy evenings.'),say('How was your day?'),say('Come sit closer.')];
console.log(JSON.stringify(replies));
""")
        joined = " ".join(result).lower()
        self.assertTrue(any(word in result[0].lower() for word in ("drink", "glass", "poured")))
        self.assertIn("red", result[1].lower())
        self.assertTrue(any(word in result[2].lower() for word in ("noticed", "pleased", "dignity", "impossible", "insufferable", "compliment")))
        self.assertTrue(any(word in result[3].lower() for word in ("kiss", "closer", "come here")))
        self.assertIn("jazz", result[4].lower())
        self.assertTrue(any(word in result[5].lower() for word in ("busy", "argument", "productive", "long")))
        self.assertTrue(any(word in result[6].lower() for word in ("side", "close", "space", "shift")))
        self.assertNotIn("tell me what kind of", joined)

    def test_leslie_never_breaks_the_fantasy_to_explain_herself(self):
        result = self.run_pack("""
const text=AnonyLesliePack.entries.map(item=>item.text).join(' ').toLowerCase();
const phrases=['not conscious','i am artificial','software','this is a fiction','fictional ground','imaginary blanket','you may correct or erase','physically present','remain online','like a human','sales pitch','explicitly ask me to keep','unrecorded'];
console.log(JSON.stringify({found:phrases.filter(phrase=>text.includes(phrase))}));
""")
        self.assertEqual(result["found"], [])

    def test_return_greeting_sounds_like_a_girlfriend_not_memory_settings(self):
        result = self.run_pack("""
AnonyLesliePack.reset();const profile={name:'Leslie',patron:'Alex'};
const transcript=[{role:'user',content:'Hey babe, good to see you again'}];
const reply=AnonyLesliePack.reply({profile,transcript,memories:['You prefer honesty to performance']});
console.log(JSON.stringify({text:reply.text}));
""")
        lowered = result["text"].lower()
        self.assertTrue(any(phrase in lowered for phrase in ("hey you", "hello", "there you are", "good to see you")))
        self.assertTrue(any(phrase in lowered for phrase in ("wine", "evening", "come in", "pleased", "improve")))
        for phrase in ("correct", "erase", "memory", "preference", "whenever you wish"):
            self.assertNotIn(phrase, lowered)


if __name__ == "__main__":
    unittest.main()
