"""Product-route discovery and pre-launch policy checks."""
import json
import unittest
from html.parser import HTMLParser
from urllib.request import urlopen
from playwright.sync_api import sync_playwright, expect

ORIGIN = "http://localhost:8080"
PUBLIC = "https://bobtoncompliance.com"


class StructuredData(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.active = False
        self.blocks = []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        self.active = tag == "script" and dict(attrs).get("type") == "application/ld+json"

    def handle_data(self, data):
        if self.active:
            self.blocks.append(json.loads(data))

    def handle_endtag(self, tag):
        if tag == "script":
            self.active = False


class ProductPolicies(unittest.TestCase):
    def test_product_reuses_company_and_software_identity_without_duplicate_organisation(self):
        with urlopen(ORIGIN + "/bobton360", timeout=30) as response:
            blocks = StructuredData(response.read().decode()).blocks
        nodes = [node for block in blocks for node in block.get("@graph", [])]
        software = [node for node in nodes if node.get("@type") == "SoftwareApplication"]
        self.assertEqual(len(software), 1)
        self.assertEqual(software[0]["@id"], PUBLIC + "/#software-bobton360")
        self.assertEqual(software[0]["provider"]["@id"], PUBLIC + "/#organization")
        self.assertEqual(software[0]["creator"]["@id"], PUBLIC + "/#organization")
        self.assertEqual([node for node in nodes if node.get("@type") == "Organization"], [])

    def test_product_is_not_described_as_released(self):
        with urlopen(ORIGIN + "/bobton360", timeout=30) as response:
            blocks = StructuredData(response.read().decode()).blocks
        software = next(node for block in blocks for node in block["@graph"]
                        if node.get("@type") == "SoftwareApplication")
        self.assertEqual(software["softwareVersion"], "Pre-release (in development)")

    def test_enquiry_only_product_has_no_transactional_offer_or_incompatible_properties(self):
        software_nodes = []
        for path in ("/", "/bobton360"):
            with urlopen(ORIGIN + path, timeout=30) as response:
                blocks = StructuredData(response.read().decode()).blocks
            nodes = [node for block in blocks for node in block["@graph"]]
            self.assertEqual([node for node in nodes if node.get("@type") == "Offer"], [])
            for node in nodes:
                self.assertNotIn("availability", node)
                if node.get("@type") == "Brand":
                    self.assertNotIn("parentOrganization", node)
                if node.get("@type") == "SoftwareApplication":
                    self.assertNotIn("brand", node)
                    self.assertNotIn("manufacturer", node)
                    self.assertNotIn("offers", node)
                    self.assertEqual(node["url"], PUBLIC + "/bobton360")
                    self.assertEqual(node["publisher"]["name"], "Bobton Compliance Solutions")
                    software_nodes.append(node)
        self.assertEqual(len(software_nodes), 2)
        self.assertEqual(software_nodes[0], software_nodes[1])

    def test_homepage_early_access_and_demo_use_existing_enquiry_without_activation(self):
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            page = browser.new_page(viewport={"width": 1280, "height": 1800}, reduced_motion="reduce")
            for action in ("Request Early Access", "Book a Demo"):
                page.goto(ORIGIN, wait_until="networkidle")
                page.get_by_role("button", name=action, exact=True).click()
                expect(page.locator("#contact form")).to_be_in_viewport()
                self.assertEqual(page.url.split("#")[0].rstrip("/"), ORIGIN)
                page.locator('select[name="enquiryType"]').select_option(label="Request a Product Demo")
                self.assertEqual(page.locator('select[name="enquiryType"]').input_value(), "Request a Product Demo")
            browser.close()

    def test_platform_navigation_reaches_product_and_demo_reuses_existing_enquiry(self):
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            page = browser.new_page(viewport={"width": 1280, "height": 1800}, reduced_motion="reduce")
            page.goto(ORIGIN + "/careers", wait_until="networkidle")
            page.get_by_role("contentinfo").get_by_role("link", name="Bobton360 Platform", exact=True).click()
            page.wait_for_url(ORIGIN + "/bobton360")
            page.get_by_role("link", name="Book a Demo", exact=True).click()
            page.wait_for_url(ORIGIN + "/#contact")
            expect(page.locator("#contact form")).to_be_visible()
            page.locator('select[name="enquiryType"]').select_option(label="Request a Product Demo")
            self.assertEqual(page.locator('select[name="enquiryType"]').input_value(), "Request a Product Demo")
            browser.close()


if __name__ == "__main__":
    unittest.main()