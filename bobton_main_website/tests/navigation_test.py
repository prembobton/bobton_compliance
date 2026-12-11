"""Behaviour checks for public navigation and progressive content visibility."""
import unittest
from playwright.sync_api import sync_playwright, expect

ORIGIN = "http://localhost:8080"


class PublicNavigation(unittest.TestCase):
    def test_footer_reaches_homepage_sections_from_careers(self):
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            page = browser.new_page(viewport={"width": 1280, "height": 1800}, reduced_motion="reduce")
            for label, section in (("About Bobton", "about"),
                                   ("Industries", "industries"), ("Contact", "contact")):
                with self.subTest(section=section):
                    page.goto(ORIGIN + "/careers", wait_until="networkidle")
                    page.get_by_role("contentinfo").get_by_role("link", name=label, exact=True).click()
                    page.wait_for_url(ORIGIN + "/#" + section)
                    expect(page.locator("#" + section)).to_be_visible()
            browser.close()

    def test_footer_careers_link_reaches_existing_page(self):
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            page = browser.new_page(viewport={"width": 1280, "height": 1800})
            page.goto(ORIGIN, wait_until="networkidle")
            page.get_by_role("contentinfo").get_by_role("link", name="Careers", exact=True).click()
            page.wait_for_url(ORIGIN + "/careers")
            expect(page.get_by_role("heading", name="Build the Future of AML Compliance")).to_be_visible()
            browser.close()

    def test_homepage_primary_content_visible_without_javascript(self):
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            page = browser.new_page(viewport={"width": 1280, "height": 1800}, java_script_enabled=False)
            page.goto(ORIGIN, wait_until="load")
            heading = page.get_by_role("heading", name="Safeguarding Every Angle of Your Business Compliance")
            self.assertTrue(heading.is_visible())
            self.assertTrue(heading.evaluate("""node => {
                for (let parent = node; parent; parent = parent.parentElement) {
                    if (getComputedStyle(parent).opacity === '0') return false;
                }
                return true;
            }"""))
            browser.close()


if __name__ == "__main__":
    unittest.main()