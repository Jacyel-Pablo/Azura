from django.contrib import admin
from .models import AZURAAula


@admin.register(AZURAAula)
class AulaAdmin(admin.ModelAdmin):
    list_display = ('id', 'curso', 'link_video', 'nome_video')
