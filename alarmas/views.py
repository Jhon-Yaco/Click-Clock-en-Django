from django.shortcuts import render, redirect
from .models import Alarma
from .forms import AlarmaForm

# Vista para la página de bienvenida (index.html)
def index_view(request):
    return render(request, 'alarmas/index.html')

# Vista para la página de alarmas (alarma_main.html)
def alarma_view(request):
    if request.method == 'POST':
        dias_seleccionados = request.POST.getlist('dias')
        dias_string = ",".join(dias_seleccionados) 
        post_data = request.POST.copy()
        post_data['dias'] = dias_string



        form = AlarmaForm(post_data)
        if form.is_valid():
            form.save()
            return redirect('alarma_main')

    todas_las_alarmas = Alarma.objects.all()
    form_vacio = AlarmaForm()
    contexto = {
        'lista_de_alarmas': todas_las_alarmas,
        'form': form_vacio
    }
    return render(request, 'alarmas/alarma_main.html', contexto)

# Vista para eliminar alarmas 
def eliminar_alarma(request, alarma_id):
    alarma_a_borrar = Alarma.objects.get(id=alarma_id)
    alarma_a_borrar.delete()
    return redirect('alarma_main')



# Vista para pausar o reanudar una alarma
def pausar_alarma(request, alarma_id):
    # 1. Buscamos la alarma específica por su ID
    alarma = Alarma.objects.get(id=alarma_id)
    
    # 2. Invertimos su estado 'activa' (si es True lo vuelve False, y viceversa)
    alarma.activa = not alarma.activa
    
    # 3. Guardamos el cambio en la base de datos
    alarma.save()
    
    # 4. Redirigimos al usuario de vuelta a la página de alarmas
    return redirect('alarma_main')