"""Industry publication policy and shared identity references."""
import unittest
from urllib.request import urlopen
from xml.etree import ElementTree
from bobton360_test import StructuredData
from seo_indexing_test import PagePolicy

ORIGIN = "http://localhost:8080"
PUBLIC = "https://bobtoncompliance.com"
SLUGS = ("gold-jewellery", "corporate-service-providers", "law-firms", "audit-firms")


class IndustryRules(unittest.TestCase):
    def test_four_preview_pages_reference_existing_company_and_software(self):
        for slug in SLUGS:
            path = "/industries/" + slug
            with self.subTest(path=path), urlopen(ORIGIN + path, timeout=30) as response:
                self.assertEqual(response.status, 200)
                html = response.read().decode()
                self.assertEqual(PagePolicy(html).canonicals, [PUBLIC + path])
                self.assertEqual(PagePolicy(html).robots, ["index, follow"])
                blocks = StructuredData(html).blocks
                nodes = [node for block in blocks for node in block.get("@graph", [])]
                page = next(node for node in nodes if node.get("@type") == "WebPage")
                self.assertEqual(page["publisher"]["@id"], PUBLIC + "/#organization")
                self.assertEqual(page["about"]["@id"], PUBLIC + "/#software-bobton360")
                self.assertEqual([node for node in nodes if node.get("@type") in
                                  ("Organization", "Offer", "AggregateRating", "Review")], [])

    def test_approved_industry_pages_enter_active_sitemap_once(self):
        with urlopen(ORIGIN + "/sitemap.xml", timeout=30) as response:
            root = ElementTree.fromstring(response.read())
        locations = [node.text for node in root.findall("{*}url/{*}loc")]
        for slug in SLUGS:
            self.assertEqual(locations.count(PUBLIC + "/industries/" + slug), 1)
        self.assertEqual(len(locations), 8)


if __name__ == "__main__":
    unittest.main()