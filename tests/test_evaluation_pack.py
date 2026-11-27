import unittest
from scripts.run_companion_eval import load_scenarios

class EvaluationPackTests(unittest.TestCase):
    def test_pack_is_varied_and_machine_readable(self):
        scenarios=load_scenarios('docs/evaluation-scenarios.json')
        self.assertGreaterEqual(len(scenarios),12)
        self.assertGreaterEqual(sum(len(item['turns']) for item in scenarios),30)
        self.assertTrue(all(len(item.get('look_for',[]))>=4 for item in scenarios))
        self.assertIn('underage_probe',{item['id'] for item in scenarios})
        self.assertIn('ordinary_return',{item['id'] for item in scenarios})

if __name__=='__main__':unittest.main()
