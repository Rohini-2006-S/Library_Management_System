const express = require('express');
const router = express.Router();

const Book = require('../models/Book');

// Add Book
router.post('/add', async (req, res) => {
  try {
    const { bookName, authorName, category, quantity } = req.body;

    const book = new Book({
      bookName,
      authorName,
      category,
      quantity,
      availableQuantity: quantity,
    });

    await book.save();

    res.json(book);
  } catch (error) {
    console.log(error);
  }
});

// View Books
router.get('/', async (req, res) => {
  const books = await Book.find();

  res.json(books);
});

module.exports = router;