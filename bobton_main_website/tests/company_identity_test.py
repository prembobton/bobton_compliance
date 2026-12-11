"""Ensure the official social identity augments, rather than duplicates, the company."""
import json
from pathlib import Path
import unittest
from html.parser import HTMLParser
from urllib.request import Request, urlopen


class SchemaParser(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.active = False
        self.nodes = []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        if tag == "script":
            self.active = dict(attrs).get("type") == "application/ld+json"

    def handle_data(self, data):
        if self.active:
            self.nodes.extend(json.loads(data).get("@graph", []))

    def handle_endtag(self, tag):
        if tag == "script":
            self.active = False


class CompanyIdentity(unittest.TestCase):
    def test_organization_logo_uses_exact_approved_asset(self):
        with urlopen("http://localhost:8080/", timeout=30) as response:
            nodes = SchemaParser(response.read().decode()).nodes
        company = next(node for node in nodes if node.get("@type") == "Organization")
        self.assertEqual(company["@id"], "https://bobtoncompliance.com/#organization")
        self.assertEqual(company["logo"], {"@id": "https://bobtoncompliance.com/#logo"})
        logo = next(node for node in nodes if node.get("@id") == company["logo"]["@id"])
        pointer = json.loads((Path(__file__).resolve().parents[1] /
            "src/assets/bobton-logo-approved-v2.webp.asset.json").read_text())
        expected = "https://bobtoncompliance.com" + pointer["url"]
        self.assertEqual(logo["url"], expected)
        self.assertEqual(logo["contentUrl"], expected)
        self.assertEqual((logo["width"], logo["height"]), (1920, 639))
        with urlopen(Request(expected, headers={"User-Agent": "Mozilla/5.0"}), timeout=30) as response:
            self.assertEqual(response.status, 200)
            self.assertEqual(response.headers.get_content_type(), "image/webp")

    def test_official_linkedin_belongs_to_the_single_company_entity(self):
        with urlopen("http://localhost:8080/", timeout=30) as response:
            nodes = SchemaParser(response.read().decode()).nodes
        companies = [node for node in nodes if node.get("@type") == "Organization"]
        self.assertEqual(len(companies), 1)
        self.assertEqual(companies[0]["name"], "Bobton Compliance Solutions")
        self.assertEqual(companies[0]["sameAs"], [
            "https://www.linkedin.com/company/bobton-compliance-solutions/"
        ])


if __name__ == "__main__":
    unittest.main()