const mongoose = require('mongoose');
const { Schema } = mongoose;

// Book Schema
const bookSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  author: {
    type: String,
    required: true,
    trim: true,
  },
  isbn: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['fiction', 'non-fiction', 'comics', 'biography'],
  },
  copies: {
    type: Number,
    required: true,
    min: 1,
  },
  available: {
    type: Number,
    default: function () {
      return this.copies;
    },
  },
});

// Member Schema
const memberSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address'],
  },
  joinDate: {
    type: Date,
    default: Date.now,
  },
  booksIssued: [
    {
      type: Schema.Types.ObjectId,
      ref: 'Book',
    },
  ],
});

// Compile models
const Book = mongoose.model('Book', bookSchema);
const Member = mongoose.model('Member', memberSchema);

module.exports = { Book, Member };  