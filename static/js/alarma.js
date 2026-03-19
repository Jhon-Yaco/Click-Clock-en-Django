document.addEventListener('DOMContentLoaded', () => {

    const formNuevaAlarma = document.getElementById('form-nueva-alarma');
    const contenedorAlarmas = document.getElementById('contenedor-alarmas');

    if (!formNuevaAlarma || !contenedorAlarmas) {
        return; // Si no es la página de alarmas, el script no hace nada.
    }

    /*

    DESACTIVADO TEMPORALMENTE (FASE 1)

    Esta función 'cargarAlarmas' ya no es necesaria para la carga inicial,
    porque ahora es Django (el servidor) quien dibuja la lista de alarmas
    directamente en el HTML. 
    La reactivaremos más adelante para actualizar la lista sin recargar la página.
    */
    /*
    function cargarAlarmas() {
        fetch('/ClickClockOrganize/AlarmaServlet')
            .then(response => {
                // ...código antiguo...
            })
            .catch(error => console.error('Error al cargar alarmas:', error));
    }
    */

    /*

    ¡¡¡DESACTIVADO TEMPORALMENTE (LA PARTE MÁS IMPORTANTE)!!!

    Esta es la lógica que interceptaba el formulario. La desactivamos para
    dejar que el formulario se envíe de la forma tradicional, que es
    lo que nuestro 'views.py' de Django está esperando ahora mismo.
    */
    /*
    formNuevaAlarma.addEventListener('submit', function (event) {
        event.preventDefault();
        const diasSeleccionados = Array.from(document.querySelectorAll('input[name="dias"]:checked')).map(cb => cb.value);

        const datosAlarma = {
            hora: document.getElementById('hora-alarma').value,
            tono: document.getElementById('tono-alarma').value,
            dias: diasSeleccionados.join(','),
            posponer: parseInt(document.getElementById('posponer-minutos').value || '0', 10)
        };

        fetch('/ClickClockOrganize/AlarmaServlet', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datosAlarma)
        })
        .then(async response => {
            // ...código antiguo...
        })
        .then(data => {
            // ...código antiguo...
        })
        .catch(error => {
            console.error("Error al guardar:", error);
            alert('No se pudo guardar la alarma.');
        });
    });
    */

    // --- LÓGICA PARA LOS BOTONES PAUSAR Y ELIMINAR ---
    // Dejamos esta parte activa, pero la lógica de 'fetch' para eliminar también
    // está comentada porque aún no hemos creado la URL en Django para ello.
    contenedorAlarmas.addEventListener('click', function(event) {
        const boton = event.target;
        const id = boton.dataset.id;
        if (!id) return;

        // ELIMINAR
        if (boton.classList.contains('btn-eliminar')) {
            if (!confirm('¿Estás seguro de que quieres eliminar esta alarma?')) return;
            
            alert('Aún no hemos conectado el botón de eliminar a Django. ¡Siguiente paso!');

            /*
            // Este fetch lo conectaremos más adelante a una URL de Django
            fetch(`/ClickClockOrganize/EliminarAlarmaServlet?id=${encodeURIComponent(id)}`, {
                method: 'POST'
            })
            .then(async response => {
                // ...código antiguo...
            })
            .then(data => {
                // ...código antiguo...
            })
            .catch(error => {
                // ...código antiguo...
            });
            */
        }

        // PAUSAR/REANUDAR
        if (boton.classList.contains('btn-pausar')) {
            alert('La función de pausar/reanudar la conectamos en el siguiente paso.');
        }
    });

    // La llamada inicial también se desactiva porque la función está comentada.
    // cargarAlarmas();
});