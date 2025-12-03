from django.db import models


class App(models.Model):
    name = models.CharField('Назва')

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = 'Назва таблиці в однині'  # не зрозуміло коли використовується
        verbose_name_plural = 'Назва таблиці'
