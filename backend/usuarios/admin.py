import os
from django.contrib import admin
from .models import AZURAUsuario
from cryptography.fernet import Fernet

# f = Fernet(os.environ['SECRET_KEY'].encode()) # Cria uma instância do Fernet usando a chave secreta

# Register your models here.
@admin.register(AZURAUsuario)
class AZURAUsuarioAdmin(admin.ModelAdmin):
    list_display = ('id', 'data_proximo_pagamento', 'data_criacao_conta', 'ativo', 'admin')
    # list_display = ('id', 'email_decrypt', 'id_assinatura_decrypt', 'plano_atual_decrypt', 'data_proximo_pagamento', 'data_criacao_conta', 'ativo', 'admin')

    # def email_decrypt(self, obj):
    #     return f.decrypt(obj.email.encode()).decode()
    
    # def id_assinatura_decrypt(self, obj):
    #     if (obj.id_assinatura != ""):
    #         return f.decrypt(obj.id_assinatura.encode()).decode()
    
    # def plano_atual_decrypt(self, obj):
    #     return f.decrypt(obj.plano_atual.encode()).decode()