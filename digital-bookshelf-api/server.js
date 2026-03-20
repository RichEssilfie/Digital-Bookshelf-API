// server.js
// Entry point for the Digital Bookshelf API

require("dotenv").config();
const express = require("express");
const connectDB = require("./db/connection");
const bookRoutes = require("./routes/bookRoutes");

// ── Validate critical env vars ────────────────────────────────────────────────
if (!process.env.MONGO_URI) {
  console.error("❌ MONGO_URI is not defined in .env — aborting.");
  process.exit(1);
}

// ── Connect to MongoDB ────────────────────────────────────────────────────────
connectDB();

// ── Initialise Express app ────────────────────────────────────────────────────
const app = express();

// Parse incoming JSON bodies
app.use(express.json());

// ── Routes ────────────────────────────────────────────────────────────────────
// Health check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "📚 Digital Bookshelf API is running.",
    version: "1.0.0",
    endpoints: {
      books: "/api/books",
      createBook: "POST /api/books",
      getAllBooks: "GET /api/books",
      getOneBook: "GET /api/books/:id",
      updateBook: "PUT /api/books/:id",
      deleteBook: "DELETE /api/books/:id",
    },
  });
});

// Book CRUD routes
app.use("/api/books", bookRoutes);

// ── 404 handler ───────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});

// ── Global error handler ──────────────────────────────────────────────────────
app.use((err, req, res, _next) => {
  console.error(err.stack);
  res
    .status(500)
    .json({ success: false, message: "Internal server error.", error: err.message });
});

// ── Start server ──────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => {
  console.log(`🚀 Digital Bookshelf API listening on http://localhost:${PORT}`);
});

// ── Graceful shutdown ─────────────────────────────────────────────────────────
process.on("SIGINT", () => {
  console.log("\n🛑 Shutting down gracefully...");
  server.close(() => {
    console.log("✅ HTTP server closed.");
    process.exit(0);
  });
});

module.exports = app; // exported for testing
