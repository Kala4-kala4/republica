from django.contrib import admin
from .models import Note, Poll, Choice

admin.site.register(Note)
admin.site.register(Poll)
admin.site.register(Choice)
admin.site.register(Comment)