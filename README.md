# booklib REST API

REST API для управления библиотекой книг с отзывами.

## API Endpoints

### Книги

- `POST /api/books` - Создать книгу
- `GET /api/books` - Список книг с фильтрами
- `GET /api/books/:id` - Получить книгу
- `PUT /api/books/:id` - Обновить книгу
- `DELETE /api/books/:id` - Удалить книгу
- `GET /api/books/genres` - Список жанров

### Отзывы

- `POST /api/reviews` - Создать отзыв
- `GET /api/reviews/book/:bookId` - Отзывы книги
- `DELETE /api/reviews/:id` - Удалить отзыв

### Примеры запросов:

```bash
# Создать книгу
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Война и мир",
    "author": "Лев Толстой",
    "isbn": "9785170123456",
    "genre": "Роман",
    "publication_year": 1869
  }'

# Поиск книг по автору
curl "http://localhost:3000/api/books?author=Толстой&sortBy=title&order=ASC"

# Добавить отзыв
curl -X POST http://localhost:3000/api/reviews \
  -H "Content-Type: application/json" \
  -d '{
    "book_id": 1,
    "reviewer_name": "Иван Иванов",
    "rating": 5,
    "comment": "Отличная книга!"
  }'
```

## Переменные окружения

```env
DATABASE_URL=postgres://postgres:my_pass@localhost:5432/booklib-api?sslmode=disable
PORT=3000
NODE_ENV=development
```

## Структура проекта

```
.
├── docker-compose.yml
├── migrations/
│   ├── 1764081949621_create-books-table.js
│   └── 1764082031850_create-reviews-table.js
│   └── 1764082103564_add-description-to-books.js
│   └── 1764083659093_increase-isbn-length.js
├── src/
│   ├── database/
│   ├── repositories/
│   ├── routes/
│   ├── types/
│   └── server.ts
└── package.json
```

## Особенности

- ✅ TypeScript для type-safety
- ✅ PostgreSQL в Docker с версионированием данных
- ✅ Миграции БД с node-pg-migrate
- ✅ Healthcheck для PostgreSQL
- ✅ Hot-reload в режиме разработки
- ✅ Индексы для быстрого поиска
- ✅ Foreign keys с CASCADE DELETE
- ✅ Фильтрация и сортировка
- ✅ Пагинация результатов
