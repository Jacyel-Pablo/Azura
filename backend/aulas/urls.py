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
from .views import aula_video, aulas_por_curso, apagarAulaVideo, criarAula

urlpatterns = [
    path("aula_video/", aula_video),
    path("aulas_por_curso/", aulas_por_curso),
    path("apagaraulavideo/", apagarAulaVideo),
    path("criar_aula/", criarAula),
]