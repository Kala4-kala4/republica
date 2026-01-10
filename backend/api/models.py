from django.db import models
from django.contrib.auth.models import User

class Note(models.Model):
    title = models.CharField(max_length=100)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='notes')

    def __str__(self):
        return self.title

class Poll(models.Model):
    title = models.CharField(max_length=80)
    question = models.CharField(max_length=80)
    created_at = models.DateTimeField(auto_now_add=True)
    author = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='polls')
    
    def __str__(self):
        return f'Title: {self.title} question: {self.question} author: {self.author}'

class Choice(models.Model):
    poll = models.ForeignKey(Poll, on_delete=models.CASCADE, related_name='choices')
    text = models.CharField(max_length=200)

    def __str__(self):
        return f'Poll: {self.poll.title} text: {self.text}'

class Vote(models.Model):
    poll = models.ForeignKey(Poll, on_delete=models.CASCADE, related_name='votes')
    choice = models.ForeignKey(Choice, on_delete=models.CASCADE, related_name='votes')
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, related_name='votes')

    def __str__(self):
        return f'Poll: {self.poll.title} text: {self.choice.text} user: {self.user.username}'

class Comment(models.Model):
    # Связь с моделью Poll:
    # один опрос может иметь много комментариев
    poll = models.ForeignKey(
        Poll,
        on_delete=models.CASCADE,      # при удалении опроса удаляются все его комментарии
        related_name='comments',       # poll.comments.all()
        verbose_name='Опрос'
    )

    # Связь с моделью User:
    # один пользователь может оставить много комментариев
    author = models.ForeignKey(
        User,
        on_delete=models.CASCADE,      # при удалении пользователя удаляются его комментарии
        verbose_name='Автор комментария'
    )

    # Текст комментария
    text = models.TextField(
        verbose_name='Текст комментария'
    )

    # Дата и время создания комментария
    # auto_now_add=True — поле заполняется автоматически при создании
    created_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name='Дата создания'
    )

    def __str__(self):
        # Краткое текстовое представление комментария
        return f'Комментарий от {self.author} к опросу "{self.poll}"'

