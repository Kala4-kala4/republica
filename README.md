# Проект "Simple votings"

## Запуск проекта

### Регулярный запуск
- cd backend
- - . ./.venv/bin/activate - если Linux/MacOs
- - . ./.venv/Scripts/activate - если Windows
- python3 manage.py runserver
- Открыть второй терминал
- cd ../
- cd frontend
- npm run dev
- перейти по ссылке из терминала frontend

### Первый запуск
- cd backend
- python3 -m venv .venv - создание виртуального окружения
- - . ./.venv/bin/activate - активация виртуального акружения если Linux/MacOs
- - . ./.venv/Scripts/activate - активация виртуального акружения если Windows
- pip install -r requirements.txt - скачивание нужных библиотек для бэкенда
- python manage.py runserver - запуск бэкенда
- Открыть второй терминал
- cd ../
- cd frontend
- npm i - скачивание всех нужных библиотек для фронтенда
- npm run dev - запуск фронтенда
- перейти по ссылке из терминала frontend
- в файле frontend/.env прописан адрес бэкенда, убедитесь совпадает ли он с вашим из терминала backend
- в случае различия перезапишите его на версию из терминала





### Цель
Предоставить пользователю сервис, на котором можно быстро создать голосование и собрать мнения пользователей касательно какого-либо вопроса

### Технологический стек:
- Python 3.12
- Django 5.1+
- SQLite

### Инструкция по настройке проекта:
1. Склонировать проект
2. Открыть проект в PyCharm с наcтройками по умолчанию
3. Создать виртуальное окружение (через settings -> project "simple votings" -> project interpreter)
4. Открыть терминал в PyCharm, проверить, что виртуальное окружение активировано.
5. Обновить pip:
   ```bash
   pip install --upgrade pip
   ```
6. Установить в виртуальное окружение необходимые пакеты: 
   ```bash
   pip install -r requirements.txt
   ```

7. Создать уникальный ключ приложения.  
   Генерация делается в консоли Python при помощи команд:
   ```bash
   python manage.py shell -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
   ```
   Далее полученное значение подставляется в соответствующую переменную.
   Внимание! Без выполнения этого пункта никакие команды далее не запустятся.

7. Синхронизировать структуру базы данных с моделями: 
   ```bash
   python manage.py migrate
   ```


## Установка Frontend зависимостей

### Предварительные требования
- **Node.js** версии 18.x или выше
- **npm** версии 9.x или выше

### Стандартная установка
```bash
cd frontend
npm install