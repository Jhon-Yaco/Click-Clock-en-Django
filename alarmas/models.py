from django.db import models

class Alarma(models.Model):
    nombre = models.CharField(max_length=100)
    hora = models.TimeField()
    activa = models.BooleanField(default=True)
    dias = models.CharField(max_length=20, blank=True, null=True)


    def __str__(self):
        return f"{self.nombre} - {self.hora.strftime('%H:%M')}"