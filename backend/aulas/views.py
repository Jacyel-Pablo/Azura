from django.shortcuts import render
from django.http import JsonResponse, FileResponse
from django.views.decorators.csrf import csrf_exempt
from django.middleware.csrf import get_token
from .models import AZURAAula
from usuarios.models import AZURAUsuario
from cryptography.fernet import Fernet
import os
import jwt

# Create your views here.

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
                aula = AZURAAula.objects.filter(curso__nome=nome_curso).values("link_video", "nome_video")
                aula = list(aula.values())

                # Logica para retornar os vídeos com base no plano do usuário

                videos = []

                for i in range(len(aula)):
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