python3 -m venv .venv - создание виртуального окружения
. ./.venv/bin/Scripts/activate - активация виртуального окружения если Windows

pip install requirements.txt - скачивание нужных библиотек для бэкенда
python manage.py runserver - запуск бэкенда

все классы в бд создавать по примеру Note:
    создание класса в api/models.py
    создание сериалайзера в api/serializers.py
    добавление ссылок для получения в api/urls.py
    создание логики класса в api/views.py