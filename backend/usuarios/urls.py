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
from .views import criarUsuario, login, verificar_jwt, verificar_admin, csrftoken, apagarUsuario, pegarDataCriacaoConta, pegarPlanoAtualProximoPagamento, planoUsuario, ativarUsuario

urlpatterns = [
    path('csrftoken/', csrftoken),
    path('criarusuario/', criarUsuario),
    path('login/', login),
    path('verificar_jwt/', verificar_jwt),
    path('verificar_admin/', verificar_admin, name='verificar_admin'),
    path('apagar_usuario/', apagarUsuario),
    path('data_criacao_conta/', pegarDataCriacaoConta),
    path('plano_atual_proximo_pagamento/', pegarPlanoAtualProximoPagamento),
    path('plano_usuario/', planoUsuario),
    path('ativar_usuario/', ativarUsuario),
]
