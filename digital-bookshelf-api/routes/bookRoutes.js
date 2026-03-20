// routes/bookRoutes.js
// Express router – full CRUD for /api/books

const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

// ─────────────────────────────────────────────
// POST /api/books  — Create a new book
// ─────────────────────────────────────────────
router.post("/", async (req, res) => {
  try {
    const { title, author, isbn, publishedDate, inStock } = req.body;

    // Basic presence validation
    if (!title || !author) {
      return res.status(400).json({
        success: false,
        message: "Title and author are required fields.",
      });
    }

    const book = await Book.create({
      title,
      author,
      isbn,
      publishedDate,
      inStock,
    });

    return res.status(201).json({
      success: true,
      message: "Book added to the Digital Bookshelf successfully.",
      data: book,
    });
  } catch (error) {
    // Mongoose duplicate-key error (unique ISBN)
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: `A book with ISBN "${req.body.isbn}" already exists.`,
      });
    }
    // Mongoose validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages });
    }
    return res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
});

// ─────────────────────────────────────────────
// GET /api/books  — Read all books
// ─────────────────────────────────────────────
router.get("/", async (req, res) => {
  try {
    // Optional query filters: ?inStock=true&author=Tolkien
    const filter = {};
    if (req.query.inStock !== undefined) {
      filter.inStock = req.query.inStock === "true";
    }
    if (req.query.author) {
      filter.author = { $regex: req.query.author, $options: "i" };
    }
    if (req.query.title) {
      filter.title = { $regex: req.query.title, $options: "i" };
    }

    const books = await Book.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: books.length,
      data: books,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
});

// ─────────────────────────────────────────────
// GET /api/books/:id  — Read a single book
// ─────────────────────────────────────────────
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res
        .status(404)
        .json({ success: false, message: "Book not found." });
    }

    return res.status(200).json({ success: true, data: book });
  } catch (error) {
    if (error.name === "CastError") {
      return res
        .status(400)
        .json({ success: false, message: "Invalid book ID format." });
    }
    return res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
});

// ─────────────────────────────────────────────
// PUT /api/books/:id  — Full replacement update
// ─────────────────────────────────────────────
router.put("/:id", async (req, res) => {
  try {
    const { title, author, isbn, publishedDate, inStock } = req.body;

    if (!title || !author) {
      return res.status(400).json({
        success: false,
        message:
          "PUT requires both title and author (full replacement). Use PATCH for partial updates.",
      });
    }

    // runValidators ensures schema validation on update
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { title, author, isbn, publishedDate, inStock },
      { new: true, runValidators: true, overwrite: true }
    );

    if (!book) {
      return res
        .status(404)
        .json({ success: false, message: "Book not found." });
    }

    return res.status(200).json({
      success: true,
      message: "Book fully updated (replaced).",
      data: book,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: `A book with ISBN "${req.body.isbn}" already exists.`,
      });
    }
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages });
    }
    if (error.name === "CastError") {
      return res
        .status(400)
        .json({ success: false, message: "Invalid book ID format." });
    }
    return res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
});

// ─────────────────────────────────────────────
// DELETE /api/books/:id  — Remove a book
// ─────────────────────────────────────────────
router.delete("/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res
        .status(404)
        .json({ success: false, message: "Book not found." });
    }

    // Best-practice: return a success message, NOT the deleted document
    return res.status(200).json({
      success: true,
      message: `Book "${book.title}" has been removed from the Digital Bookshelf.`,
      deletedId: book._id,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res
        .status(400)
        .json({ success: false, message: "Invalid book ID format." });
    }
    return res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
});

module.exports = router;
