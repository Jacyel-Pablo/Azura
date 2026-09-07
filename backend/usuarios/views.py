from dotenv import load_dotenv
import os
from django.shortcuts import render
from django.middleware.csrf import get_token
from json import loads
from django.http import JsonResponse
from cryptography.fernet import Fernet
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth.hashers import make_password, check_password
import hashlib
import requests
from .models import AZURAUsuario
import jwt
from datetime import datetime, timedelta, timezone

# Create your views here.

load_dotenv() # Carrega as variáveis de ambiente do arquivo .env

def enviarEmail(emailUsuario, titulo, texto, linkSite):
    API_KEY = os.environ['KEY_EMAIL_BREVO'].encode()

    url = "https://api.brevo.com/v3/smtp/email"

    headers = {
        "accept": "application/json",
        "api-key": API_KEY,
        "content-type": "application/json",
    }

    data = {
        "sender": {
            "name": "Azura",
            "email": "jacyell.moura@gmail.com"
        },
        "to": [
            {
                "email": emailUsuario,
            }
        ],
        "subject": titulo,
        "htmlContent": f"""
            <h1>{titulo}</h1>
            <p>{texto} <a href="{linkSite}">{linkSite}</a></p>
        """
    }

    response = requests.post(url, headers=headers, json=data)

    return response.status_code

anoNumerico = {
    "01": "Janeiro",
    "02": "Fevereiro",
    "03": "Março",
    "04": "Abril",
    "05": "Maio",
    "06": "Junho",
    "07": "Julho",
    "08": "Agosto",
    "09": "Setembro",
    "10": "Outubro",
    "11": "Novembro",
    "12": "Dezembro"
}

def removerBytes(texto):
    texto = str(texto)
    texto_decodificado = texto[2:]
    texto_decodificado = texto_decodificado[:-1]

    return texto_decodificado

@csrf_exempt
def csrftoken(request):
    try:
        return JsonResponse({"valor": get_token(request)})

    except Exception as e:
        print(f"ocorreu um erro {e}")

        return JsonResponse({"error": "Não foi possivel enviar o token de registro"})

def planoUsuario(request):
    try:
        if request.method != "GET":
            return JsonResponse({'error': 'Método não permitido'}, status=405)

        f = Fernet(os.environ['SECRET_KEY'].encode()) # Cria uma instância do Fernet usando a chave secreta

        jwt_atual = request.headers.get("Authorization").split(" ")[1]

        token = jwt.decode(jwt_atual, os.environ['SECRET_KEY_JWT'], algorithms=["HS256"])

        usuario = AZURAUsuario.objects.get(id=token["id"])

        if usuario.ativo:
            return JsonResponse({"valor": f.decrypt(usuario.plano_atual.encode()).decode()})

        else:
            return JsonResponse({'error': 'A conta do usuário não está ativa'}, status=400)            

    except Exception as e:
        print(f"ocorreu um erro {e}")

        return JsonResponse({"error": "Não foi possivel pegar o plano atual"})

def criarUsuario(request):      
    try:
        if request.method == 'POST':
            f = Fernet(os.environ['SECRET_KEY'].encode()) # Cria uma instância do Fernet usando a chave secreta

            dados = loads(request.body)
            email = dados.get('email')

            # Email para enviar o link para ativa a conta
            emailEnvio = email

            email_hash = hashlib.sha256(email.encode()).hexdigest() # Gerar o hash do email

            plano = dados.get('plano')

            token_card = dados.get("token_card")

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
                senha = make_password(senha)

                plano_atual = f.encrypt(plano.encode()) # Criptografar o plano atual
                plano_atual = removerBytes(plano_atual)
            
                if (plano != "Junior"):
                    headers = {
                        "Content-Type": "application/json",
                        "Authorization": f"Bearer {os.environ["PIRVATE_KEY_MERCADO_PAGO"]}",
                        # "X-Idempotency-Key": str(uuid.uuid4())
                    }

                    planos_id = {
                        "Pleno": os.environ["PLANO_PLENO"],
                        "Senior": os.environ["PLANO_SENIOR"]
                    }

                    json_req = {
                        "preapproval_plan_id": planos_id[plano],
                        "reason": "Plano da assinatura",
                        "payer_email": email,
                        "card_token_id": token_card,
                        "auto_recurring": {
                            "frequency": 1,
                            "frequency_type": "months",
                            "transaction_amount": 1,
                            "currency_id": "BRL"
                        },
                        "back_url": "https://www.mercadopago.com.ar",
                        "status": "authorized"
                    }

                    res = requests.post("https://api.mercadopago.com/preapproval", headers=headers, json=json_req)

                    email = f.encrypt(email.encode()) # Criptografar o email
                    email = removerBytes(email)

                    id_assinatura = f.encrypt(res.json()["id"].encode())
                    id_assinatura = removerBytes(id_assinatura)

                    usuario = AZURAUsuario.objects.create(email=email, email_hash=email_hash, id_assinatura=id_assinatura, senha=senha, plano_atual=plano_atual, data_proximo_pagamento=res.json()["next_payment_date"].split("T")[0])
                    
                    jwt_login = jwt.encode({'id': str(usuario.id), "iat": datetime.now(timezone.utc), "exp": datetime.now(timezone.utc) + timedelta(hours=1)}, os.environ['SECRET_KEY_JWT'], algorithm='HS256')
                        
                    return JsonResponse({'result': 'Usuário criado com sucesso', 'jwt': jwt_login}, status=200)

                # Aqui e enviado caso o plano gratuito for selecionado pelo usuário

                email = f.encrypt(email.encode()) # Criptografar o email
                email = removerBytes(email)

                usuario = AZURAUsuario.objects.create(email=email, email_hash=email_hash, id_assinatura="", senha=senha, plano_atual=plano_atual, data_proximo_pagamento=None)

                emailParaUsuario = enviarEmail(emailEnvio, "Ativação da conta", "Olá usuário verificamos que você criou uma conta no nosso\nsite para ativar sua conta acesse esse link:", os.getenv('URL_FRONT') + f"/ativar?id={usuario.id}")

                if emailParaUsuario == 201:
                    jwt_login = jwt.encode({'id': str(usuario.id), "iat": datetime.now(timezone.utc), "exp": datetime.now(timezone.utc) + timedelta(hours=1)}, os.environ['SECRET_KEY_JWT'], algorithm='HS256')

                    return JsonResponse({'result': 'Usuário criado com sucesso\nconfira o email para ativar sua conta\nverifique o spam', 'jwt': jwt_login}, status=200)

                else:
                    usuario.delete()

                    return JsonResponse({'error': 'Não foi possivel enviar o email para usuário tenter novamente conferindo o email'}, status=405)

        else:
            return JsonResponse({'error': 'Método não permitido'}, status=405)
        
    except Exception as e:
        print(e)
        return JsonResponse({"error": "Ocorreu um erro ao criar o usuário."})

@csrf_exempt
def ativarUsuario(request):
    try:
        if request.method != "PATCH":
            return JsonResponse({'error': 'Método não permitido'}, status=405)

        dados = loads(request.body)
        idUsuario = dados.get('idusuario')

        usuario = AZURAUsuario.objects.get(id=idUsuario)
        usuario.ativo = True

        usuario.save()

        print("oi")

        return JsonResponse({"valor": "Usuário ativado com sucesso."})

    except Exception as e:
        print(f"ocorreu um erro {e}")

        return JsonResponse({"error": "Não foi possivel ativar o usuário atual."})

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
                    usuario = AZURAUsuario.objects.get(id=token["id"])

                    if usuario.ativo:
                        return JsonResponse({'result': True}, status=200)

                    else:
                        return JsonResponse({'error': 'A conta do usuário não está ativa'}, status=400)

                except AZURAUsuario.DoesNotExist:
                    return JsonResponse({"error": "Ocorreu um erro usuário não identificado."})

            except jwt.ExpiredSignatureError:

                return JsonResponse({'error': 'Sessão inserada'}, status=405)

        else:
            return JsonResponse({'error': 'Método não permitido'}, status=405)

    except Exception as e:
        print(e)
        return JsonResponse({"error": "Ocorreu um erro usuário não identificado."})

def verificar_admin(request):
    try:
        if request.method != 'GET':
            return JsonResponse({'error': 'Método não permitido'}, status=405)

        jwt_atual = request.headers.get("Authorization").split(" ")[1]

        if not jwt_atual:
            return JsonResponse({'error': 'JWT não informado'}, status=400)

        token = jwt.decode(jwt_atual, os.environ['SECRET_KEY_JWT'], algorithms=["HS256"])
        usuario = AZURAUsuario.objects.get(id=token["id"])

        if not usuario.ativo:
            return JsonResponse({'error': 'A conta do usuário não está ativa'}, status=400)

        if usuario.admin == True:
            return JsonResponse({"admin": True})

        else:
            return JsonResponse({"admin": False})

    except jwt.ExpiredSignatureError:
        return JsonResponse({'error': 'Sessão inserada'}, status=405)

    except AZURAUsuario.DoesNotExist:
        return JsonResponse({"error": "Ocorreu um erro usuário não identificado."})

    except Exception as e:
        print(e)
        return JsonResponse({"error": "Ocorreu um erro ao verificar se o usuário é administrador."})

def login(request):
    try:
        if request.method == 'POST':
            dados = loads(request.body)
            email = dados.get('email')
            senha = dados.get('senha')

            email_hash = hashlib.sha256(email.encode()).hexdigest() # Gerar o hash do email

            try:
                usuario = AZURAUsuario.objects.get(email_hash=email_hash)

                if usuario.ativo:
                    if check_password(senha, usuario.senha):
                        jwt_login = jwt.encode({'id': str(usuario.id), "iat": datetime.now(timezone.utc), "exp": datetime.now(timezone.utc) + timedelta(hours=1)}, os.environ['SECRET_KEY_JWT'], algorithm='HS256')

                        return JsonResponse({'result': True, 'token': jwt_login}, status=200)
                    
                    else:
                        return JsonResponse({'error': 'Senha incorreta'}, status=400)

                else:
                    return JsonResponse({'error': 'A conta do usuário não está ativa'}, status=400)

            except AZURAUsuario.DoesNotExist:
                return JsonResponse({'error': 'Usuário não encontrado'}, status=404)

        else:
            return JsonResponse({'error': 'Método não permitido'}, status=405)
        
    except Exception as e:
        print(e)
        return JsonResponse({"error": "Ocorreu um erro ao realizar o login."})

def apagarUsuario(request):
    try:
        if request.method == 'POST':
            jwt_atual = request.headers.get("Authorization").split(" ")[1]

            token = jwt.decode(jwt_atual, os.environ['SECRET_KEY_JWT'], algorithms=["HS256"])

            try:
                usuario = AZURAUsuario.objects.get(id=token["id"])

                if usuario.ativo:
                    usuario.delete()

                    return JsonResponse({'valor': "Usuário deletado"}, status=200)

                else:
                    return JsonResponse({'error': 'A conta do usuário não está ativa'}, status=400)

            except AZURAUsuario.DoesNotExist:
                return JsonResponse({"error": "Ocorreu um erro usuário não identificado."})

        else:
            return JsonResponse({'error': 'Método não permitido'}, status=405)

    except Exception as e:
        print(e)
        return JsonResponse({"error": "Ocorreu um erro ao tentar apagar um usuário."})

def pegarDataCriacaoConta(request):
    try:
        if request.method == 'GET':
            jwt_atual = request.headers.get("Authorization").split(" ")[1]

            token = jwt.decode(jwt_atual, os.environ['SECRET_KEY_JWT'], algorithms=["HS256"])

            try:
                usuario = AZURAUsuario.objects.get(id=token["id"])

                if usuario.ativo:
                    data_criacao_conta = f"Conta criada em: {usuario.data_criacao_conta.strftime('%d')} de {anoNumerico[usuario.data_criacao_conta.strftime('%m')]} de {usuario.data_criacao_conta.strftime('%Y')}"

                    return JsonResponse({'data_criacao_conta': data_criacao_conta}, status=200)

                else:
                    return JsonResponse({'error': 'A conta do usuário não está ativa'}, status=400)

            except AZURAUsuario.DoesNotExist:
                return JsonResponse({"error": "Ocorreu um erro usuário não identificado."})

        else:
            return JsonResponse({'error': 'Método não permitido'}, status=405)

    except Exception as e:
        print(e)
        return JsonResponse({"error": "Ocorreu um erro ao tentar pegar a data de criação da conta."})

def pegarPlanoAtualProximoPagamento(request):
    f = Fernet(os.environ['SECRET_KEY'].encode()) # Cria uma instância do Fernet usando a chave secreta

    try:
        if request.method == 'GET':
            jwt_atual = request.headers.get("Authorization").split(" ")[1]

            token = jwt.decode(jwt_atual, os.environ['SECRET_KEY_JWT'], algorithms=["HS256"])

            try:
                usuario = AZURAUsuario.objects.get(id=token["id"])

                if usuario.ativo:
                    plano_atual = f.decrypt(usuario.plano_atual.encode()).decode()
                    data_proximo_pagamento = usuario.data_proximo_pagamento

                    dados = {
                        "plano_atual": plano_atual,
                    }

                    if (plano_atual == "Junior"):
                        dados["data_proximo_pagamento"] = "Plano gratuito, sem data de pagamento"

                    else:
                        dados["data_proximo_pagamento"] = f"Próximo pagamento em: {data_proximo_pagamento.strftime('%d')} de {anoNumerico[data_proximo_pagamento.strftime('%m')]} de {data_proximo_pagamento.strftime('%Y')}"

                    return JsonResponse({'valor': dados}, status=200)

                else:
                    return JsonResponse({'error': 'A conta do usuário não está ativa'}, status=400)

            except AZURAUsuario.DoesNotExist:
                return JsonResponse({"error": "Ocorreu um erro usuário não identificado."})

        else:
            return JsonResponse({'error': 'Método não permitido'}, status=405)

    except Exception as e:
        print(e)
        return JsonResponse({"error": "Ocorreu um erro ao tentar pegar o plano atual e a data do próximo pagamento."})
    