const express = require("express");
const Book = require("./book.model");
const {
  postBook,
  getAllBooks,
  getSingleBook,
  updateBook,
  deleteBook,
} = require("./book.controller");
const verifyAdminToken = require("../middleware/verifyAdminToken");

const router = express.Router();

//post a book

router.post("/create-book", verifyAdminToken, postBook);

//get all books
router.get("/all-books", getAllBooks);

//get single book
router.get("/:id", getSingleBook);

//update  a book
router.put("/edit/:id", verifyAdminToken, updateBook);

//delete a book
router.delete("/delete/:id", verifyAdminToken, deleteBook);

module.exports = router;
