"""
URL configuration for app project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from .views import lista_cursos, salvarCursosHistorico, listaCursosHistorico, apagarCurso, apagarCursoDoBanco, criarCurso

urlpatterns = [
    path('lista_cursos/', lista_cursos, name='lista_cursos'),
    path('salvar_cursos_historico/', salvarCursosHistorico),
    path('lista_cursos_historico/', listaCursosHistorico),
    path('apagar_curso/', apagarCurso),
    path('apagarcursodobanco/', apagarCursoDoBanco),
    path('criar_curso/', criarCurso),
]
