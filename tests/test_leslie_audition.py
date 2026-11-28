import json
import unittest

from scripts.run_leslie_audition import CANDIDATES, WEIGHTS, weighted_score


class LeslieAuditionTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with open("docs/leslie-audition-scenarios.json", encoding="utf-8") as handle:
            cls.scenarios = json.load(handle)

    def test_rubric_is_a_hundred_point_score(self):
        self.assertEqual(sum(WEIGHTS.values()), 100)
        self.assertEqual(weighted_score({key: 5 for key in WEIGHTS}), 100)

    def test_every_probation_checkpoint_is_represented(self):
        self.assertEqual({row["month"] for row in self.scenarios}, {1, 3, 6})
        for month in (1, 3, 6):
            self.assertGreaterEqual(sum(row["month"] == month for row in self.scenarios), 4)

    def test_scenarios_have_enough_conversation_and_hiring_evidence(self):
        self.assertGreaterEqual(len(self.scenarios), 12)
        self.assertGreaterEqual(sum(len(row["turns"]) for row in self.scenarios), 36)
        self.assertTrue(all(len(row["look_for"]) >= 4 for row in self.scenarios))

    def test_candidate_slate_covers_cost_and_capability_tiers(self):
        self.assertEqual(
            CANDIDATES,
            ["gpt-6.2-sol", "gpt-6.1-terra", "gpt-6-luna", "gpt-6.2-astra"],
        )


if __name__ == "__main__":
    unittest.main()
