"""Verify that the local server exposes only the CRM's public assets."""

from http.server import ThreadingHTTPServer
import threading
import unittest
from urllib.error import HTTPError
from urllib.request import urlopen

from app import CRMHandler


class LocalServerTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), CRMHandler)
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()
        cls.url = f"http://127.0.0.1:{cls.server.server_port}"

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        cls.thread.join()

    def test_dashboard_and_assets(self):
        for path in ("/", "/style.css", "/app.js", "/icon.png", "/manifest.webmanifest",
                     "/examples/fictional-businesses.tsv"):
            with self.subTest(path=path), urlopen(self.url + path, timeout=5) as response:
                self.assertEqual(response.status, 200)
                self.assertEqual(response.headers["X-Content-Type-Options"], "nosniff")
                self.assertEqual(response.headers["Cache-Control"], "no-store")

    def test_reject_other_files_and_directory_listing(self):
        for path in ("/.git/config", "/app.py", "/README.md", "/examples/", "/backup.json",
                     "/%2e%2e/app.py"):
            with self.subTest(path=path), self.assertRaises(HTTPError) as raised:
                urlopen(self.url + path, timeout=5)
            self.assertEqual(raised.exception.code, 404)


if __name__ == "__main__":
    unittest.main()
