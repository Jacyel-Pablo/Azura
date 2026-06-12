from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.middleware.csrf import get_token

# Create your views here.

@csrf_exempt
def csrf_token(request):
    return JsonResponse({'csrfToken': get_token(request)})