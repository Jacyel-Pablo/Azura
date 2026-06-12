from django.test import TestCase


class CursosConfigTest(TestCase):
    def test_app_is_configured(self):
        from django.apps import apps
        self.assertTrue(apps.is_installed('cursos'))
