from dotenv import load_dotenv
import os
from django.db import models
from cryptography.fernet import Fernet
import uuid

# Create your models here.

load_dotenv() # Carrega as variáveis de ambiente do arquivo .env

class AZURAUsuario(models.Model):
    id = models.UUIDField(
        primary_key=True, 
        default=uuid.uuid4, 
        editable=False
    )
    email = models.CharField(unique=True, default="")
    email_hash = models.CharField(max_length=64, unique=True, default="") # Campo para armazenar o hash do email
    id_assinatura = models.CharField(max_length=255, unique=True, default="", blank=True, null=True)
    senha = models.CharField(max_length=100, default="")
    plano_atual = models.CharField(max_length=100, default='Gratuito')
    data_proximo_pagamento = models.DateField(null=True, blank=True, default="")
    data_criacao_conta = models.DateField(auto_now_add=True, null=True, blank=True)
    cursos = models.ManyToManyField('cursos.AZURACurso', blank=True, related_name='usuarios')
    ativo = models.BooleanField(default=False)
    admin = models.BooleanField(default=False)