from dotenv import load_dotenv
import os
from django.shortcuts import render
from json import loads
from django.http import JsonResponse
from cryptography.fernet import Fernet
from django.views.decorators.csrf import csrf_exempt
import hashlib
from .models import Usuario
import jwt
from datetime import datetime, timedelta, timezone

# Create your views here.

load_dotenv() # Carrega as variáveis de ambiente do arquivo .env

f = Fernet(os.environ['SECRET_KEY'].encode()) # Cria uma instância do Fernet usando a chave secreta

def removerBytes(texto):
    texto = str(texto)
    texto_decodificado = texto[2:]
    texto_decodificado = texto_decodificado[:-1]

    return texto_decodificado

def criarUsuario(request):  
    try:
        if request.method == 'POST':
            dados = loads(request.body)
            email = dados.get('email')

            email_hash = hashlib.sha256(email.encode()).hexdigest() # Gerar o hash do email

            plano = dados.get('plano')

            senha = dados.get('senha')

            confirmarSenha = dados.get('confirmarSenha')

            todos_os_planos = ["Junior", "Pleno", "Senior"]

            if (plano not in todos_os_planos):
                return JsonResponse({'error': 'Plano inválido'}, status=400)

            if (confirmarSenha != senha):
                return JsonResponse({'error': 'As senhas não coincidem'}, status=400)
            
            if (len(email) < 5 and len(senha) < 5):
                return JsonResponse({'error': 'Email e senha devem ter pelo menos 5 caracteres'}, status=400)
            
            else:
                email = f.encrypt(email.encode()) # Criptografar o email
                email = removerBytes(email)

                senha = hashlib.sha256(senha.encode()).hexdigest() # Gerar o hash da senha
                senha = removerBytes(senha)

                plano_atual = f.encrypt(plano.encode()) # Criptografar o plano atual
                plano_atual = removerBytes(plano_atual)

                usuario = Usuario.objects.create(email=email, email_hash=email_hash, senha=senha, saldo_atual=0.0, plano_atual=plano_atual, data_proximo_pagamento=None)

                jwt_login = jwt.encode({'id': str(usuario.id), "iat": datetime.now(timezone.utc), "exp": datetime.now(timezone.utc) + timedelta(hours=1)}, os.environ['SECRET_KEY_JWT'], algorithm='HS256')

                return JsonResponse({'result': 'Usuário criado com sucesso', 'jwt': jwt_login}, status=200)

        else:
            return JsonResponse({'error': 'Método não permitido'}, status=405)
        
    except Exception as e:
        print(e)
        return JsonResponse({"error": "Ocorreu um erro ao criar o usuário."})

@csrf_exempt
def verificar_jwt(request):
    try:
        if request.method == 'POST':
            dados = loads(request.body)
            jwt_atual = dados.get("jwt")
            jwt_atual = jwt_atual.encode()

            try:
                token = jwt.decode(jwt_atual, os.environ['SECRET_KEY_JWT'], algorithms=["HS256"])

                try:
                    Usuario.objects.get(id=token["id"])

                    return JsonResponse({'result': True}, status=200)

                except Usuario.DoesNotExist:
                    return JsonResponse({"error": "Ocorreu um erro usuário não identificado."})

            except jwt.ExpiredSignatureError:

                return JsonResponse({'error': 'Sessão inserada'}, status=405)

        else:
            return JsonResponse({'error': 'Método não permitido'}, status=405)

    except Exception as e:
        print(e)
        return JsonResponse({"error": "Ocorreu um erro usuário não identificado."})

def login(request):
    try:
        if request.method == 'POST':
            dados = loads(request.body)
            email = dados.get('email')
            senha = dados.get('senha')

            email_hash = hashlib.sha256(email.encode()).hexdigest() # Gerar o hash do email

            senha_hash = hashlib.sha256(senha.encode()).hexdigest() # Gerar o hash da senha
            senha_hash = removerBytes(senha_hash)

            try:
                usuario = Usuario.objects.get(email_hash=email_hash)

                if usuario.senha == senha_hash:
                    jwt_login = jwt.encode({'id': str(usuario.id), "iat": datetime.now(timezone.utc), "exp": datetime.now(timezone.utc) + timedelta(hours=1)}, os.environ['SECRET_KEY_JWT'], algorithm='HS256')

                    return JsonResponse({'result': True, 'token': jwt_login}, status=200)
                
                else:
                    return JsonResponse({'error': 'Senha incorreta'}, status=400)

            except Usuario.DoesNotExist:
                return JsonResponse({'error': 'Usuário não encontrado'}, status=404)

        else:
            return JsonResponse({'error': 'Método não permitido'}, status=405)
        
    except Exception as e:
        print(e)
        return JsonResponse({"error": "Ocorreu um erro ao realizar o login."})