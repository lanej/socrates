"""Prove that the structural checker catches broken references, not style."""

import importlib.util
import tempfile
import unittest
from pathlib import Path

SOURCE = Path(__file__).resolve().parents[1] / "scripts/check-spec.py"
module_spec = importlib.util.spec_from_file_location("check_spec", SOURCE)
module = importlib.util.module_from_spec(module_spec)
module_spec.loader.exec_module(module)


class SpecValidation(unittest.TestCase):
    def test_example(self):
        path = Path(__file__).resolve().parents[1] / "examples/parcel-risk/spec"
        self.assertEqual(module.check_spec(path), [])

    def test_socrates_own_spec(self):
        path = Path(__file__).resolve().parents[1] / "spec"
        self.assertEqual(module.check_spec(path), [])

    def test_one_file_is_sufficient(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            (root / "README.md").write_text("# No change required\nThe current behavior satisfies the request.\n")
            self.assertEqual(module.check_spec(root), [])

    def test_broken_link(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            (root / "feature.md").write_text("# Feature\n[requirement](R1-missing.md)\n")
            self.assertIn("broken link", " ".join(module.check_spec(root)))

    def test_duplicate_id(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            (root / "one.md").write_text("# R1 - First\n")
            (root / "two.md").write_text("# R1 - Second\n")
            self.assertIn("duplicate R1", " ".join(module.check_spec(root)))

    def test_nested_record_headings_have_stable_ids(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            (root / "one.md").write_text("# First\n## D1 - One\n")
            (root / "two.md").write_text("# Second\n### D1 - Two\n")
            self.assertIn("duplicate D1", " ".join(module.check_spec(root)))

    def test_repository_without_spec_is_not_valid(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            (root / "README.md").write_text("# Readme\n")
            self.assertIn("not found", " ".join(module.check_spec(root / "spec")))

    def test_fenced_examples_are_not_references(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            (root / "feature.md").write_text("# Feature\n```md\n[example](missing.md)\n```\n")
            self.assertEqual(module.check_spec(root), [])


if __name__ == "__main__":
    unittest.main()
