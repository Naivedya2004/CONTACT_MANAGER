from rest_framework import viewsets
from .models import Contact, Phone
from .serializers import ContactSerializer, PhoneSerializer

class ContactViewSet(viewsets.ModelViewSet):
    queryset = Contact.objects.all().order_by('first_name', 'last_name')
    serializer_class = ContactSerializer

class PhoneViewSet(viewsets.ModelViewSet):
    queryset = Phone.objects.all().select_related('contact').order_by('contact__first_name', 'label')
    serializer_class = PhoneSerializer

