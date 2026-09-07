from django.shortcuts import render
from django.http import JsonResponse
from .models import AZURACurso, AZURACursoAssistidos
from usuarios.models import AZURAUsuario
from json import loads
import jwt
import os

# Create your views here.

def lista_cursos(request):
    try:
        if request.method != 'GET':
            return JsonResponse({'error': "Método não permitido"}, status=405)

        cursos = AZURACurso.objects.all()
        cursos = list(cursos.values())

        for i in range(len(cursos)):
            del cursos[i]["id"]

        return JsonResponse(cursos, safe=False)

    except Exception as e:
        print(f"Erro ao listar os cursos: {e}")
        return JsonResponse({'error': "Ocorreu um erro ao listar os cursos"}, status=500)

def criarCurso(request):
    try:
        if request.method != 'POST':
            return JsonResponse({'error': "Método não permitido"}, status=405)

        dados = loads(request.body)
        nome = dados.get('nome')
        banner = dados.get('banner')

        # Pegar o token JWT do cabeçalho da requisição e faz a decodificação do token para pegar o id do usuário
        jwt_token = request.headers.get("Authorization").split(" ")[1]

        jwt_token_decoded = jwt.decode(jwt_token, os.getenv("SECRET_KEY_JWT"), algorithms=["HS256"])

        # Pegar o usuário do banco de dados com base no id decodificado do token JWT
        usuario = AZURAUsuario.objects.get(id=jwt_token_decoded["id"])

        if usuario.ativo:
            if usuario.admin:
                AZURACurso.objects.create(nome=nome, banner=banner)

                return JsonResponse({'valor': True}, status=201)

            else:
                return JsonResponse({'error': 'Acesso negado, usuário não e admin'}, status=400)

        else:
            return JsonResponse({'error': 'A conta do usuário não está ativa'}, status=400)

    except Exception as e:
        print(f"Erro ao criar o curso: {e}")
        return JsonResponse({'error': "Ocorreu um erro ao criar o curso"}, status=500)

# Armazena os cursos na tabela CursoAssistidos
def salvarCursosHistorico(request):
    try:
        if request.method != 'POST':
            return JsonResponse({'error': "Método não permitido"}, status=405)

        dados = loads(request.body)

        # Pegar o token JWT do cabeçalho da requisição e faz a decodificação do token para pegar o id do usuário
        jwt_token = request.headers.get("Authorization").split(" ")[1]

        jwt_token_decoded = jwt.decode(jwt_token, os.getenv("SECRET_KEY_JWT"), algorithms=["HS256"])

        # Pegar o usuário do banco de dados com base no id decodificado do token JWT
        usuario = AZURAUsuario.objects.get(id=jwt_token_decoded["id"])

        if usuario.ativo:
            curso_atual = dados.get('curso')

            curso = AZURACurso.objects.get(nome=curso_atual)

            AZURACursoAssistidos.objects.create(fk_curso=curso, fk_usuario=usuario)

            return JsonResponse({'valor': True}, status=201)

        else:
            return JsonResponse({'error': 'A conta do usuário não está ativa'}, status=400)

    except Exception as e:
        if (str(e).startswith('duplicate key value violates unique constraint "unique_fk_curso_fk_usuario"') == True):
            return JsonResponse({'valor': True}, status=201)

        else:
            print(f"Erro ao salvar o curso assistido: {e}")

            return JsonResponse({'error': "Ocorreu um erro ao salvar o curso assistido"}, status=500)

# Lista os cursos que estão na tabela de historico da tabela CursoAssistidos
def listaCursosHistorico(request):
    try:
        if request.method != 'GET':
            return JsonResponse({'error': "Método não permitido"}, status=405)

        # Pegar o token JWT do cabeçalho da requisição e faz a decodificação do token para pegar o id do usuário
        jwt_token = request.headers.get("Authorization").split(" ")[1]

        jwt_token_decoded = jwt.decode(jwt_token, os.getenv("SECRET_KEY_JWT"), algorithms=["HS256"])

        usuario = AZURAUsuario.objects.get(id=jwt_token_decoded["id"])

        if usuario.ativo:
            cursosHistorico = list(AZURACursoAssistidos.objects.filter(fk_usuario=usuario).values("fk_curso_id"))

            dadosCursos = []

            for i in range(len(cursosHistorico)):
                cursos = AZURACurso.objects.get(id=cursosHistorico[i]["fk_curso_id"])

                dadosCursos.append({
                    "nome": cursos.nome,
                    "banner": cursos.banner
                })

            return JsonResponse({'valor': dadosCursos}, status=201)

        else:
            return JsonResponse({'error': 'A conta do usuário não está ativa'}, status=400)

    except Exception as e:
        print(f"Erro ao lista os cursos do historico: {e}")

        return JsonResponse({'error': "Ocorreu um erro ao lista o curso do historico"}, status=500)

def apagarCurso(request):
    try:
        if request.method != 'DELETE':
            return JsonResponse({'error': "Método não permitido"}, status=405)

        # Pegar o token JWT do cabeçalho da requisição e faz a decodificação do token
        jwt_token = request.headers.get("Authorization").split(" ")[1]

        jwt_token_decoded = jwt.decode(jwt_token, os.getenv("SECRET_KEY_JWT"), algorithms=["HS256"])

        usuario = AZURAUsuario.objects.get(id=jwt_token_decoded["id"])

        if usuario.ativo:
            dados = loads(request.body)
            nomeCurso = dados.get('nomeCurso')

            curso = AZURACurso.objects.get(nome=nomeCurso)

            AZURACursoAssistidos.objects.get(fk_usuario=usuario, fk_curso=curso).delete()

            return JsonResponse({"valor": True})

        else:
            return JsonResponse({'error': 'A conta do usuário não está ativa'}, status=400)

    except Exception as e:
        print(f"Erro ao apagar o cursos do historico: {e}")

        return JsonResponse({'error': "Ocorreu um erro ao apagar o curso do historico"}, status=500)

def apagarCursoDoBanco(request):
    try:
        if request.method != 'DELETE':
            return JsonResponse({'error': "Método não permitido"}, status=405)

        dados = loads(request.body)
        cursoNome = dados.get("cursonome")

        # Pegar o token JWT do cabeçalho da requisição e faz a decodificação do token para pegar o id do usuário
        jwt_token = request.headers.get("Authorization").split(" ")[1]

        jwt_token_decoded = jwt.decode(jwt_token, os.getenv("SECRET_KEY_JWT"), algorithms=["HS256"])

        # Pegar o usuário do banco de dados com base no id decodificado do token JWT
        usuario = AZURAUsuario.objects.get(id=jwt_token_decoded["id"])

        if usuario.ativo:
            if usuario.admin:
                AZURACurso.objects.get(nome=cursoNome).delete()

                return JsonResponse({"valor": True})

            else:
                return JsonResponse({'error': 'Acesso negado, usuário não e admin'}, status=400)

        else:
            return JsonResponse({'error': 'A conta do usuário não está ativa'}, status=400)

    except Exception as e:
        print(e)
        return JsonResponse({'error': "Ocorreu um erro ao apagar o curso"}, status=500)