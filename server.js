const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());
app.use(express.json());

let books = [];

app.post('/books', (req, res) => {
  const { bookno, title, price } = req.body;

  if (!bookno || !title || !price) {
    return res.status(400).json({ message: 'Please provide bookno, title, and price.' });
  }

  const newBook = { bookno, title, price };

  books.push(newBook);

  res.status(201).json({ message: 'Book added successfully!', book: newBook });
});

app.get('/books', (req, res) => {
  res.json(books);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
