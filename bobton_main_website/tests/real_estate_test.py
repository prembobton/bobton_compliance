"""Real Estate route identity, publication policy and enquiry navigation."""
import unittest
from urllib.request import urlopen
from xml.etree import ElementTree
from playwright.sync_api import sync_playwright, expect
from bobton360_test import StructuredData

ORIGIN = "http://localhost:8080"
PATH = "/industries/real-estate"
PUBLIC = "https://bobtoncompliance.com"


class RealEstatePolicies(unittest.TestCase):
    def test_industry_page_references_existing_product_and_company(self):
        with urlopen(ORIGIN + PATH, timeout=30) as response:
            blocks = StructuredData(response.read().decode()).blocks
        nodes = [node for block in blocks for node in block.get("@graph", [])]
        page = next(node for node in nodes if node.get("@type") == "WebPage")
        self.assertEqual(page["url"], PUBLIC + PATH)
        self.assertEqual(page["about"]["@id"], PUBLIC + "/#software-bobton360")
        self.assertEqual(page["publisher"]["@id"], PUBLIC + "/#organization")
        self.assertEqual([node for node in nodes if node.get("@type") in
                          ("Organization", "Offer", "AggregateRating", "Review")], [])

    def test_approved_industry_page_is_included_once_in_active_sitemap(self):
        with urlopen(ORIGIN + "/sitemap.xml", timeout=30) as response:
            root = ElementTree.fromstring(response.read())
        locations = [node.text for node in root.findall("{*}url/{*}loc")]
        self.assertEqual(locations.count(PUBLIC + PATH), 1)
        self.assertIn(PUBLIC + "/bobton360", locations)

    def test_internal_discovery_and_all_enquiry_actions_reuse_contact(self):
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            page = browser.new_page(viewport={"width": 1280, "height": 1800}, reduced_motion="reduce")
            for source, label in (("/", "Explore Real Estate AML"),
                                  ("/bobton360", "AML software for UAE real estate")):
                page.goto(ORIGIN + source, wait_until="networkidle")
                page.get_by_role("link", name=label, exact=True).click()
                page.wait_for_url(ORIGIN + PATH)
            for label, index in (("Book a Demo", 0), ("Request Early Access", 0),
                                 ("Book a Demo", 1), ("Contact Us", 0)):
                page.goto(ORIGIN + PATH, wait_until="networkidle")
                page.locator("main").get_by_role("link", name=label, exact=True).nth(index).click()
                page.wait_for_url(ORIGIN + "/#contact")
                expect(page.locator("#contact form")).to_be_visible()
                page.locator('select[name="enquiryType"]').select_option(label="Request a Product Demo")
                self.assertEqual(page.locator('select[name="enquiryType"]').input_value(), "Request a Product Demo")
            browser.close()


if __name__ == "__main__":
    unittest.main()