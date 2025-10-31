from rest_framework import serializers
from .models import Contact, Phone

class PhoneSerializer(serializers.ModelSerializer):
    class Meta:
        model = Phone
        fields = ['id', 'label', 'number', 'contact']

class ContactSerializer(serializers.ModelSerializer):
    phones = PhoneSerializer(many=True, read_only=True)

    class Meta:
        model = Contact
        fields = ['id', 'first_name', 'last_name', 'email', 'phones']
