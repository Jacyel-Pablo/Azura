from dotenv import load_dotenv
import os
from django.db import models
from cryptography.fernet import Fernet
import uuid

# Create your models here.

load_dotenv() # Carrega as variáveis de ambiente do arquivo .env

f = Fernet(os.environ['SECRET_KEY'].encode()) # Cria uma instância do Fernet usando a chave secreta

class Usuario(models.Model):
    id = models.UUIDField(
        primary_key=True, 
        default=uuid.uuid4, 
        editable=False
    )
    email = models.EmailField(unique=True)
    email_hash = models.CharField(max_length=64, unique=True) # Campo para armazenar o hash do email
    senha = models.CharField(max_length=100)
    saldo_atual = models.FloatField(default=0.0)
    plano_atual = models.CharField(max_length=100, default='Gratuito')
    data_proximo_pagamento = models.DateField(null=True, blank=True)
    cursos = models.ManyToManyField('cursos.Curso', blank=True, related_name='usuarios')