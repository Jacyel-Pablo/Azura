from django.contrib import admin
from .models import Aula


@admin.register(Aula)
class AulaAdmin(admin.ModelAdmin):
    list_display = ('id', 'curso', 'link_video')
