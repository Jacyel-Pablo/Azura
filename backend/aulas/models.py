from django.db import models


class Aula(models.Model):
    curso = models.ForeignKey('cursos.Curso', on_delete=models.CASCADE, related_name='aulas')
    link_video = models.CharField(max_length=500)

    def __str__(self):
        return f"Aula de {self.curso.nome}: {self.link_video}"