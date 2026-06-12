from django.db import models


class Curso(models.Model):
    banner = models.CharField(max_length=255, blank=True)
    nome = models.CharField(max_length=100)

    def __str__(self):
        return f"{self.nome}"
