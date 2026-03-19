from django.urls import path
from . import views

urlpatterns = [
    # Ruta para mostrar el módulo de alarmas (la teníamos)
    path('', views.alarma_view, name='alarma_main'),
    
    # Ruta para eliminar una alarma (la teníamos)
    path('eliminar/<int:alarma_id>/', views.eliminar_alarma, name='eliminar_alarma'),
    
    # ¡¡¡NUEVA RUTA AÑADIDA!!!
    # Cuando alguien vaya a /alarmas/pausar/NÚMERO/, se ejecutará la vista 'pausar_alarma'
    path('pausar/<int:alarma_id>/', views.pausar_alarma, name='pausar_alarma'),
]