from django.urls import path
from django.contrib import admin
from . import views


urlpatterns = [
    path('admin/', admin.site.urls),
    path('notes/', views.NoteListCreate.as_view(), name='note-list'),
    path('notes/delete/<int:pk>', views.NoteDelete.as_view(), name='delete-note'),
    path('user/profile/', views.UserProfileView.as_view(), name='user-profile'),
    path('polls/', views.PollCreate.as_view(), name='poll-list'),
    path('polls/delete/<int:pk>', views.PollDelete.as_view(), name='poll-delete'),
    path('choices/', views.ChoiceCreate.as_view(), name='poll-list'),
    path('choices/<int:index>', views.ChoiceCreate.as_view(), name='choice-create'),
]
