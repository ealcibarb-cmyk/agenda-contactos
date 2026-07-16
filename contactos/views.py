from django.shortcuts import render, redirect, get_object_or_404
from django.contrib import messages
from .models import Contacto
from .forms import ContactoForm

def lista_contactos(request):
    contactos = Contacto.objects.all().order_by('nombre')
    return render(request, 'contactos/lista.html', {'contactos': contactos})

def guardar_contacto(request):
    if request.method == 'POST':
        contacto_id = request.POST.get('contacto_id')

        if contacto_id:
            # Modo edición: actualiza el registro existente
            contacto = get_object_or_404(Contacto, id=contacto_id)
            form = ContactoForm(request.POST, instance=contacto)
        else:
            # Modo registro: crea uno nuevo
            form = ContactoForm(request.POST)

        if form.is_valid():
            form.save()
            messages.success(request, "Contacto guardado correctamente.")
        else:
            messages.error(request, "Revisa los datos ingresados.")

    return redirect('lista_contactos')

def eliminar_contacto(request, contacto_id):
    contacto = get_object_or_404(Contacto, id=contacto_id)
    if request.method == 'POST':
        contacto.delete()
        messages.success(request, "Contacto eliminado.")
    return redirect('lista_contactos')