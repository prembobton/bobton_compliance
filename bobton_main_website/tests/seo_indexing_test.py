"""Run with python3 -m unittest discover -s tests -p '*_test.py'."""
import unittest
from urllib.request import urlopen
from xml.etree import ElementTree
from html.parser import HTMLParser

ORIGIN = "http://localhost:8080"
PUBLIC = "https://bobtoncompliance.com"
LEGAL = (
    "privacy-policy", "terms-of-use", "cookie-policy", "aml-disclaimer",
    "data-protection-policy", "refund-policy",
)


class PagePolicy(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.robots = []
        self.canonicals = []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "meta" and attrs.get("name") == "robots":
            self.robots.append(attrs.get("content"))
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonicals.append(attrs.get("href"))


def read(path):
    with urlopen(ORIGIN + path, timeout=30) as response:
        return response.read().decode()


class IndexingRules(unittest.TestCase):
    def test_unfinished_legal_pages_are_not_indexable(self):
        for doc in LEGAL:
            with self.subTest(document=doc):
                self.assertEqual(PagePolicy(read("/legal/" + doc)).robots, ["noindex, follow"])

    def test_completed_public_pages_remain_indexable(self):
        for path in ("/", "/bobton360", "/careers", "/industries/real-estate", "/industries/gold-jewellery", "/industries/corporate-service-providers", "/industries/law-firms", "/industries/audit-firms"):
            with self.subTest(path=path):
                self.assertEqual(PagePolicy(read(path)).robots, ["index, follow"])

    def test_each_page_identifies_its_own_canonical_url(self):
        for path in ("/", "/bobton360", "/careers", "/industries/real-estate", "/industries/gold-jewellery", "/industries/corporate-service-providers", "/industries/law-firms", "/industries/audit-firms", *("/legal/" + doc for doc in LEGAL)):
            with self.subTest(path=path):
                self.assertEqual(PagePolicy(read(path)).canonicals, [PUBLIC + path])

    def test_sitemap_contains_only_completed_canonical_pages(self):
        root = ElementTree.fromstring(read("/sitemap.xml"))
        locations = [node.text for node in root.findall("{*}url/{*}loc")]
        self.assertEqual(sorted(locations), sorted(PUBLIC + path for path in (
            "/", "/bobton360", "/careers", "/industries/real-estate",
            "/industries/gold-jewellery", "/industries/corporate-service-providers",
            "/industries/law-firms", "/industries/audit-firms")))

    def test_sitemap_omits_lastmod_without_page_specific_timestamps(self):
        root = ElementTree.fromstring(read("/sitemap.xml"))
        self.assertEqual(root.findall("{*}url/{*}lastmod"), [])

    def test_crawlers_can_reach_unfinished_legal_pages(self):
        rules = read("/robots.txt").splitlines()
        disallowed = [line.split(":", 1)[1].strip() for line in rules
                      if line.lower().startswith("disallow:")]
        for doc in LEGAL:
            path = "/legal/" + doc
            self.assertFalse(any(rule and path.startswith(rule) for rule in disallowed))


if __name__ == "__main__":
    unittest.main()