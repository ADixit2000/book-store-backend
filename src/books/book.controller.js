const Book = require("./book.model");

const postBook = async (req, res) => {
  try {
    const newBook = await Book.create({ ...req.body });
    await newBook.save();
    res
      .status(200)
      .json({ message: "Book created successfully", book: newBook });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Fai led to created book", error: error.message });
  }
};
//get all books

const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    if (!books) {
      res.status(404).send({ message: "No books found" });
    }
    res.status(200).send({ books });
  } catch (error) {
    res
      .status(500)
      .send({ message: "Failed to fetch books", error: error.message });
  }
};

//get single book

const getSingleBook = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id);
    if (!book) {
      res.status(404).send({ message: "Book not found" });
    }
    res.status(200).send({ message: "Book fetched successfully", book: book });
  } catch (error) {
    res
      .status(500)
      .send({ message: "Failed to fetch book", error: error.message });
  }
};

//update a book
const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedBook = await Book.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    if (!updatedBook) {
      res.status(404).send({ message: "Book not found" });
    }
    res
      .status(200)
      .send({ message: "Book updated successfully", book: updatedBook });
  } catch (error) {
    res
      .status(500)
      .send({ message: "Failed to update book", error: error.message });
  }
};

//delete a book
const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedBook = await Book.findByIdAndDelete(id);
    if (!deletedBook) {
      res.status(404).send({ message: "Book not found" });
    }
    res
      .status(200)
      .send({ message: "Book deleted successfully", book: deletedBook });
  } catch (error) {
    res
      .status(500)
      .send({ message: "Failed to delete book", error: error.message });
  }
};

module.exports = {
  postBook,
  getAllBooks,
  getSingleBook,
  updateBook,
  deleteBook,
};
