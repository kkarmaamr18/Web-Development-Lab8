# Web-Development-Lab7

Express REST API for books stored in an in-memory array.

## Run

```
npm install
npm start
```

Server runs on http://localhost:5000

| Method | Route | Description |
|---|---|---|
| GET | /books | Get all books |
| GET | /books/:id | Get one book |
| POST | /books | Add a book (title and author required) |
| DELETE | /books/:id | Delete a book |
