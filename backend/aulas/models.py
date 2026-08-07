from django.db import models


class AZURAAula(models.Model):
    curso = models.ForeignKey('cursos.AZURACurso', on_delete=models.CASCADE, related_name='aulas')
    link_video = models.CharField(max_length=500, default="")
    nome_video = models.CharField(max_length=200, default="")

    def __str__(self):
        return f"Aula de {self.curso.nome}: {self.link_video}: {self.nome_video}"