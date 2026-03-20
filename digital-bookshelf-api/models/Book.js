// models/Book.js
// Mongoose schema and model for a Book document

const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Book title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },
    author: {
      type: String,
      required: [true, "Author name is required"],
      trim: true,
      maxlength: [100, "Author name cannot exceed 100 characters"],
    },
    isbn: {
      type: String,
      unique: true,
      sparse: true, // allows multiple docs with null ISBN
      trim: true,
      match: [
        /^(?:\d{9}[\dXx]|\d{13})$/,
        "ISBN must be a valid 10- or 13-digit number",
      ],
    },
    publishedDate: {
      type: Date,
      validate: {
        validator: (v) => !v || v <= new Date(),
        message: "Published date cannot be in the future",
      },
    },
    inStock: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt fields
  }
);

// Virtual: formatted published year (convenience field)
bookSchema.virtual("publishedYear").get(function () {
  return this.publishedDate ? this.publishedDate.getFullYear() : null;
});

// Ensure virtuals are included when serialising to JSON
bookSchema.set("toJSON", { virtuals: true });

const Book = mongoose.model("Book", bookSchema);

module.exports = Book;
