from django import forms
from .models import Alarma

class AlarmaForm(forms.ModelForm):
        class Meta:
            model = Alarma
            fields = ['nombre', 'hora','dias', 'activa']