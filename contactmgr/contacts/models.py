from django.db import models

class Contact(models.Model):
    first_name = models.CharField(max_length=120)
    last_name = models.CharField(max_length=120, blank=True)
    email = models.EmailField(unique=True)

    def __str__(self):
        return f"{self.first_name} {self.last_name}".strip()

class Phone(models.Model):
    contact = models.ForeignKey(Contact, on_delete=models.CASCADE, related_name='phones')
    label = models.CharField(max_length=50, default='mobile')  # e.g., mobile, work, home
    number = models.CharField(max_length=30)

    def __str__(self):
        return f"{self.label}: {self.number}"
