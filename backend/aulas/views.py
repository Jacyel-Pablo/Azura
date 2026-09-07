from django.shortcuts import render
from django.http import JsonResponse
from .models import AZURAAula
from usuarios.models import AZURAUsuario
from cursos.models import AZURACurso
from cryptography.fernet import Fernet
import json
import os
import jwt

# Create your views here.

def aulas_por_curso(request):
    try:
        if request.method != 'POST':
            return JsonResponse({"error": "Método utilizado está incorreto"})

        auth_header = request.headers.get("Authorization")

        if not auth_header or " " not in auth_header:
            return JsonResponse({"error": "Token JWT inválido"})

        jwt_token = auth_header.split(" ")[1]
        jwt_token_decoded = jwt.decode(jwt_token, os.getenv("SECRET_KEY_JWT"), algorithms=["HS256"])
        usuario = AZURAUsuario.objects.get(id=jwt_token_decoded["id"])

        if usuario.ativo == False:
            return JsonResponse({"error": "A conta do usuário não está ativa"}, status=400)

        body = {}
        if request.body:
            try:
                body = json.loads(request.body)

            except json.JSONDecodeError:
                return JsonResponse({"error": "Corpo da requisição inválido"})

        nome_curso = body.get("nomecurso")
        
        if not nome_curso:
            return JsonResponse({"error": "Nome do curso não informado"})

        aulas = list(
            AZURAAula.objects.filter(curso__nome=nome_curso).values("id", "link_video", "nome_video")
        )

        return JsonResponse({"valor": aulas}, safe=False)

    except jwt.PyJWTError:
        return JsonResponse({"error": "Token JWT inválido"})
    
    except AZURAUsuario.DoesNotExist:
        return JsonResponse({"error": "Usuário não encontrado"})
    
    except Exception as e:
        print(e)
        return JsonResponse({"error": "Ocorreu um erro ao carregar as aulas"})

def aula_video(request):
    f = Fernet(os.environ['SECRET_KEY'].encode()) # Cria uma instância do Fernet usando a chave secreta

    try:
        if request.method != 'GET':
            return JsonResponse({"error": "Método utilizado está incorreto"})
        
        try:
            # Pegar o token JWT do cabeçalho da requisição e faz a decodificação do token para pegar o id do usuário
            jwt_token = request.headers.get("Authorization").split(" ")[1]

            jwt_token_decoded = jwt.decode(jwt_token, os.getenv("SECRET_KEY_JWT"), algorithms=["HS256"])

            # Pegar o usuário do banco de dados com base no id decodificado do token JWT
            usuario = AZURAUsuario.objects.get(id=jwt_token_decoded["id"])

            if usuario.ativo:
                plano_atual_decrypt = f.decrypt(usuario.plano_atual.encode()).decode()

                # Pegar o diretorio atual do projeto e concatenar com o caminho da pasta onde estão os vídeos
                nome_curso = request.GET.get("nomecurso")
                adminModo = request.GET.get("adminmodo")
                aula = AZURAAula.objects.filter(curso__nome=nome_curso).values("link_video", "nome_video")
                aula = list(aula.values())

                # Logica para retornar os vídeos com base no plano do usuário

                videos = []

                for i in range(len(aula)):
                    if usuario.admin and adminModo != "falso":
                        videos.append({
                            "id": aula[i]["id"],
                            "url": aula[i]["link_video"],
                            "titulo": aula[i]["nome_video"]
                        })

                    else:
                        match plano_atual_decrypt:
                            case "Junior":
                                if aula[i]["nome_video"].endswith("1"):
                                    videos.append({
                                        "url": aula[i]["link_video"],
                                        "titulo": aula[i]["nome_video"]
                                    })

                                    return JsonResponse({"videos": videos}, safe=False)

                return JsonResponse({"videos": videos}, safe=False)
            
            else:
                return JsonResponse({'error': 'A conta do usuário não está ativa'}, status=400)
                
        except Exception as e:
            print(e)
            return JsonResponse({"error": "Token JWT inválido"})
    
    except Exception as e:
        print(e)
        return JsonResponse({"error": "Ocorreu um erro ao carregar as aulas"})

def criarAula(request):
    try:
        if request.method != 'POST':
            return JsonResponse({'error': "Método não permitido"}, status=405)

        dados = json.loads(request.body)
        nomeCurso = dados.get('nomeCurso')
        video = dados.get('video')
        aula = dados.get('aula')

        # Pegar o token JWT do cabeçalho da requisição e faz a decodificação do token para pegar o id do usuário
        jwt_token = request.headers.get("Authorization").split(" ")[1]

        jwt_token_decoded = jwt.decode(jwt_token, os.getenv("SECRET_KEY_JWT"), algorithms=["HS256"])

        # Pegar o usuário do banco de dados com base no id decodificado do token JWT
        usuario = AZURAUsuario.objects.get(id=jwt_token_decoded["id"])

        if usuario.ativo:
            if usuario.admin:
                curso = AZURACurso.objects.get(nome=nomeCurso)

                novaAula = AZURAAula.objects.create(curso=curso, link_video=video, nome_video=aula)

                return JsonResponse({'id': novaAula.id}, status=201)

            else:
                return JsonResponse({'error': 'Acesso negado, usuário não e admin'}, status=400)

        else:
            return JsonResponse({'error': 'A conta do usuário não está ativa'}, status=400)

    except Exception as e:
        print(f"Erro ao criar o curso: {e}")
        return JsonResponse({'error': "Ocorreu um erro ao criar o curso"}, status=500)

def apagarAulaVideo(request):
    try:
        if request.method != 'DELETE':
            return JsonResponse({'error': "Método não permitido"}, status=405)

        dados = json.loads(request.body)
        aulaId = dados.get("aulaid")

        # Pegar o token JWT do cabeçalho da requisição e faz a decodificação do token para pegar o id do usuário
        jwt_token = request.headers.get("Authorization").split(" ")[1]

        jwt_token_decoded = jwt.decode(jwt_token, os.getenv("SECRET_KEY_JWT"), algorithms=["HS256"])

        # Pegar o usuário do banco de dados com base no id decodificado do token JWT
        usuario = AZURAUsuario.objects.get(id=jwt_token_decoded["id"])

        if usuario.ativo:
            if usuario.admin:
                AZURAAula.objects.get(id=aulaId).delete()

                return JsonResponse({"valor": True})

            else:
                return JsonResponse({'error': 'Acesso negado, usuário não e admin'}, status=400)

        else:
            return JsonResponse({'error': 'A conta do usuário não está ativa'}, status=400)

    except Exception as e:
        print(e)
        return JsonResponse({'error': "Ocorreu um erro ao apagar a aula"}, status=500)