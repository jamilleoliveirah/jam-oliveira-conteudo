"""Regression checks for the publishing domain and legacy portfolio URL."""
from pathlib import Path
import unittest

from playwright.sync_api import sync_playwright


class SiteAccessTests(unittest.TestCase):
    def test_publishing_domain(self):
        root = Path(__file__).resolve().parent.parent
        self.assertEqual((root / "public/CNAME").read_text().strip(), "jamoliveira.com.br")

    def test_legacy_address_redirects_to_homepage(self):
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(headless=True)
            page = browser.new_page()
            page.goto("http://localhost:8080/jam-oliveira-conteudo/", wait_until="domcontentloaded")
            page.wait_for_url("http://localhost:8080/")
            page.get_by_role("heading", name="Jamile Oliveira", exact=True).wait_for()
            self.assertEqual(page.url, "http://localhost:8080/")
            browser.close()


if __name__ == "__main__":
    unittest.main()