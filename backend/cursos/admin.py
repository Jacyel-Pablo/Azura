from django.contrib import admin
from .models import AZURACurso, AZURACursoAssistidos


@admin.register(AZURACurso)
class CursoAdmin(admin.ModelAdmin):
    list_display = ('id', 'nome', 'banner')

@admin.register(AZURACursoAssistidos)
class CursoAssistidosAdmin(admin.ModelAdmin):
    list_display = ('id', 'fk_usuario', 'fk_curso')
