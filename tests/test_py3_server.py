"""Regression tests for the local WorkWay Python bridge."""
from __future__ import annotations

import json
import threading
import unittest
from http.server import ThreadingHTTPServer
from urllib.error import HTTPError
from urllib.request import urlopen

from py3_server import WorkWayHandler


class WorkWayBridgeTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), WorkWayHandler)
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()
        cls.base_url = f"http://127.0.0.1:{cls.server.server_port}"

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        cls.thread.join(timeout=2)

    def test_health_endpoint_returns_compatible_python_metadata(self):
        with urlopen(self.base_url + "/api/health", timeout=3) as response:
            self.assertEqual(response.status, 200)
            self.assertIn("application/json", response.headers.get("Content-Type", ""))
            payload = json.loads(response.read().decode("utf-8"))

        self.assertEqual(payload["status"], "ok")
        self.assertEqual(payload["application"], "WorkWay Smart")
        self.assertIn("Python 3", payload["runtime"])
        self.assertTrue(payload["python_version"])
        self.assertEqual(payload["python"], payload["python_version"])

    def test_root_serves_the_real_application(self):
        with urlopen(self.base_url + "/", timeout=3) as response:
            self.assertEqual(response.status, 200)
            html = response.read().decode("utf-8")
        self.assertIn("WorkWay Smart", html)
        self.assertIn('id="smartSearchForm"', html)

    def test_unknown_api_routes_return_404_instead_of_directory_listing(self):
        with self.assertRaises(HTTPError) as error:
            urlopen(self.base_url + "/api/not-a-real-route", timeout=3)
        self.assertEqual(error.exception.code, 404)
        # Consume and close the error response so Python does not emit a
        # ResourceWarning while cleaning up the deliberately rejected request.
        error.exception.read()
        error.exception.close()


if __name__ == "__main__":
    unittest.main()
