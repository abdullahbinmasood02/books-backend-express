const express = require("express");
const bookController = require("./../controllers/bookControllers.js");
const bookRouter = express.Router();

bookRouter.route("/book-stats").get(bookController.getBookStats);

bookRouter
  .route("/")
  .get(bookController.getBooks)
  .post(bookController.createBook);

bookRouter
  .route("/:id")
  .patch(bookController.updateBook)
  .get(bookController.getBookById)
  .delete(bookController.deleteBook);

module.exports = bookRouter;
