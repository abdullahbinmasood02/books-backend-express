const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "book must have a name"],
  },

  author: {
    type: String,
    required: [true, "book must have an author"],
  },

  genre: {
    type: String,
    required: [true, "book must have a genre"],
  },

  price: {
    type: Number,
  },

  pages: {
    type: Number,
  },

  ratingsAverage: {
    type: Number,
  },

  ratingsQuantity: {
    type: Number,
  },

  publishedYear: {
    type: Number,
  },

  publisher: {
    type: String,
  },

  featured: {
    type: Boolean,
  },

  summary: {
    type: String,
    maxlength: [200, "summary cant be more than 200 characters"],
    minlength: [10, "summary cant be less than 10 characters"],
  },

  secretBook: {
    type: Boolean,
    default: false,
  },
});

const bookModel = mongoose.model("books", bookSchema);
module.exports = bookModel;
