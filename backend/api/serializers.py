from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Note, Poll, Choice, Vote

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "password"]
        extra_kwargs = {"password": {"write_only": True}}

    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user

class NoteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Note
        fields = ["id", "title", "content", "created_at", "author"]
        extra_kwargs = {"author": {"read_only": True}}

class PollSerializer(serializers.ModelSerializer):
    class Meta:
        model = Poll
        fields = ["id", "title", "question", 'typeIsOne', "created_at", "author"]
        extra_kwargs = {"author": {"read_only": True}}

class ChoiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Choice
        fields = ["id", "poll", "text"]

class VoteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Vote
        fields = ["id", "poll", "choice", "user"]
        extra_kwargs = {"user": {"read_only": True}}
