const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
  bookName: String,
  authorName: String,
  category: String,
  quantity: Number,
  availableQuantity: Number,
});

module.exports = mongoose.model('Book', BookSchema);