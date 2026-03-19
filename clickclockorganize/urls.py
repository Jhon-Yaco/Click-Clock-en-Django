from django.contrib import admin
from django.urls import path, include
from alarmas.views import index_view  # 👈 AQUÍ VA

urlpatterns = [
    path('admin/', admin.site.urls),

    # App alarmas
    path('alarmas/', include('alarmas.urls')),

    # Página principal
    path('', index_view, name='index'),
]