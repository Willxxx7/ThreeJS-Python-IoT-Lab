import unittest
from app import app

class ApiTests(unittest.TestCase):
    def test_health(self):
        self.assertEqual(app.test_client().get('/health').json['status'], 'ok')
    def test_robot(self):
        data = app.test_client().get('/api/robot').json
        self.assertEqual(data['source'], 'simulated')
        self.assertEqual(len(data['joints']), 6)
        self.assertTrue(0 <= data['battery'] <= 100)
    def test_frontend(self):
        self.assertEqual(app.test_client().get('/').status_code, 200)
