from django.contrib import admin
from .models import Contact, Phone

class PhoneInline(admin.TabularInline):
    model = Phone
    extra = 1

@admin.register(Contact)
class ContactAdmin(admin.ModelAdmin):
    list_display = ('first_name', 'last_name', 'email')
    search_fields = ('first_name', 'last_name', 'email')
    inlines = [PhoneInline]

@admin.register(Phone)
class PhoneAdmin(admin.ModelAdmin):
    list_display = ('contact', 'label', 'number')
    search_fields = ('label', 'number', 'contact__first_name', 'contact__last_name')


# Register your models here.
