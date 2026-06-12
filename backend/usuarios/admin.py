import os
from django.contrib import admin
from .models import Usuario
from cryptography.fernet import Fernet

f = Fernet(os.environ['SECRET_KEY'].encode()) # Cria uma instância do Fernet usando a chave secreta

# Register your models here.
@admin.register(Usuario)
class UsuarioAdmin(admin.ModelAdmin):
    list_display = ('id', 'email_decrypt', 'saldo_atual', 'plano_atual_decrypt', 'data_proximo_pagamento')

    def email_decrypt(self, obj):
        return f.decrypt(obj.email.encode()).decode()
    
    def plano_atual_decrypt(self, obj):
        return f.decrypt(obj.plano_atual.encode()).decode()