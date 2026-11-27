import unittest
from scripts.companion_costs import estimate

class CompanionCostTests(unittest.TestCase):
    def test_one_turn_arithmetic(self):
        result=estimate('gpt-6.2-sol',messages=1,user_tokens=40,assistant_tokens=80,instructions_tokens=800,context_messages=20,opener_tokens=60)
        self.assertEqual((result['input_tokens'],result['output_tokens']),(900,80))
        self.assertEqual(result['model_cost_usd'],0.0026)

    def test_sol_is_one_quarter_astra_under_same_assumptions(self):
        sol=estimate('gpt-6.2-sol')['model_cost_usd'];astra=estimate('gpt-6.2-astra')['model_cost_usd']
        self.assertAlmostEqual(sol*4,astra,places=3)

    def test_rejects_invalid_assumptions(self):
        with self.assertRaises(ValueError):estimate(messages=-1)
        with self.assertRaises(ValueError):estimate(context_messages=0)

if __name__=='__main__':unittest.main()
