from django.db import models
from usuarios.models import AZURAUsuario

class AZURACurso(models.Model):
    banner = models.CharField(max_length=255, blank=True)
    nome = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return f"{self.nome}"

class AZURACursoAssistidos(models.Model):
    fk_curso = models.ForeignKey(AZURACurso, on_delete=models.CASCADE)
    fk_usuario = models.ForeignKey(AZURAUsuario, on_delete=models.CASCADE)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['fk_curso', 'fk_usuario'],
                name='unique_fk_curso_fk_usuario'
            )
        ]

    def __str__(self):
        return f"{self.fk_usuario}: {self.fk_curso}"