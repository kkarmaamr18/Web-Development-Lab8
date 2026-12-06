const express = require("express");
const app = express();
app.use(express.json());

let books = [
  { id: 1, title: "1984", author: "George Orwell", year: 1949, available: true },
];
let nextId = 2;

app.get("/books", (req, res) => {
  res.json(books);
});

app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id == req.params.id);
  if (!book) return res.sendStatus(404);
  res.json(book);
});

app.post("/books", (req, res) => {
  if (!req.body.title || !req.body.author) return res.sendStatus(400);
  const book = { id: nextId++, ...req.body, available: true };
  books.push(book);
  res.status(201).json(book);
});

app.delete("/books/:id", (req, res) => {
  const book = books.find((b) => b.id == req.params.id);
  if (!book) return res.sendStatus(404);
  books = books.filter((b) => b !== book);
  res.json(book);
});

app.listen(5000);
