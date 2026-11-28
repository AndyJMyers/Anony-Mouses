import re
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
CURRENT_COPY = (
    "README.md",
    "TODO.md",
    "index.html",
    "companion.html",
    "docs/foundation-review.md",
    "docs/membership-offer.md",
    "docs/product-brief.md",
    "docs/provider-enquiries.md",
)


class CurrentCopyTests(unittest.TestCase):
    def test_retired_day_pass_is_not_presented_in_current_copy(self):
        retired_offer = re.compile(
            r"£1\s*(?:for\s*24\s*hours|/\s*day)|one pound.{0,30}(?:day|night)",
            re.IGNORECASE | re.DOTALL,
        )

        for relative_path in CURRENT_COPY:
            with self.subTest(path=relative_path):
                copy = (ROOT / relative_path).read_text(encoding="utf-8")
                self.assertIsNone(retired_offer.search(copy))

    def test_public_entry_points_state_the_current_offer(self):
        for relative_path in ("README.md", "index.html"):
            with self.subTest(path=relative_path):
                copy = (ROOT / relative_path).read_text(encoding="utf-8")
                self.assertIn("£25", copy)
                self.assertIn("1,000", copy)

    def test_leslie_atlas_keeps_disclosure_at_the_doorway(self):
        copy = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn('id="leslieProfile"', copy)
        self.assertIn('href="#leslieProfile"', copy)
        self.assertIn('assets/leslie-live-20261128.webp', copy)
        self.assertIn('GU2 · AFTER DARK', copy)
        self.assertIn('Adults-only fantasy companion', copy)
        self.assertNotIn('FICTIONAL COMPANION', copy)


if __name__ == "__main__":
    unittest.main()
