# 📚 Digital Bookshelf API

**Author:** RICHARD Essilfie — DevOps Engineer  
A RESTful API built with **Node.js**, **Express**, and **Mongoose** that manages a library's digital book inventory.

---

## 🚀 Quick Start

### Prerequisites
- Node.js ≥ 18
- A MongoDB Atlas cluster (free tier works)

### Setup
```bash
# 1. Clone and install
git clone <your-repo-url>
cd digital-bookshelf-api
npm install

# 2. Configure environment
cp .env.example .env
# Edit .env and set your MONGO_URI

# 3. Start the server
npm run dev        # development (nodemon)
npm start          # production
```

Server runs on **http://localhost:3000** by default.

---

## 📁 Project Structure

```
digital-bookshelf-api/
├── db/
│   └── connection.js      # Mongoose connection logic
├── models/
│   └── Book.js            # Book schema & model
├── routes/
│   └── bookRoutes.js      # CRUD route handlers
├── .env.example           # Environment variable template
├── .gitignore             # Excludes node_modules & .env
├── package.json
├── server.js              # Express app entry point
├── README.md
└── REFLECTION.md
```

---

## 📖 API Reference

Base URL: `http://localhost:3000/api/books`

| Method | Endpoint        | Description            |
|--------|-----------------|------------------------|
| POST   | `/api/books`    | Create a new book      |
| GET    | `/api/books`    | Retrieve all books     |
| GET    | `/api/books/:id`| Retrieve a single book |
| PUT    | `/api/books/:id`| Full update (replace)  |
| DELETE | `/api/books/:id`| Delete a book          |

### Book Object
```json
{
  "_id": "664f1a2b3c4d5e6f7a8b9c0d",
  "title": "The Pragmatic Programmer",
  "author": "Andrew Hunt",
  "isbn": "9780135957059",
  "publishedDate": "2019-09-13T00:00:00.000Z",
  "inStock": true,
  "createdAt": "2024-05-23T10:00:00.000Z",
  "updatedAt": "2024-05-23T10:00:00.000Z"
}
```

---

## 🧪 Postman / Insomnia Examples

### POST /api/books — Create a Book
```
POST http://localhost:3000/api/books
Content-Type: application/json

{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "isbn": "9780132350884",
  "publishedDate": "2008-08-01",
  "inStock": true
}
```
**Response 201:**
```json
{
  "success": true,
  "message": "Book added to the Digital Bookshelf successfully.",
  "data": { "_id": "...", "title": "Clean Code", ... }
}
```

### GET /api/books — Get All Books
```
GET http://localhost:3000/api/books
```
Optional query params: `?inStock=true`, `?author=martin`, `?title=code`

### GET /api/books/:id — Get One Book
```
GET http://localhost:3000/api/books/664f1a2b3c4d5e6f7a8b9c0d
```

### PUT /api/books/:id — Full Update
```
PUT http://localhost:3000/api/books/664f1a2b3c4d5e6f7a8b9c0d
Content-Type: application/json

{
  "title": "Clean Code (2nd Ed.)",
  "author": "Robert C. Martin",
  "isbn": "9780132350884",
  "publishedDate": "2008-08-01",
  "inStock": false
}
```

### DELETE /api/books/:id — Delete
```
DELETE http://localhost:3000/api/books/664f1a2b3c4d5e6f7a8b9c0d
```
**Response 200:**
```json
{
  "success": true,
  "message": "Book \"Clean Code\" has been removed from the Digital Bookshelf.",
  "deletedId": "664f1a2b3c4d5e6f7a8b9c0d"
}
```

---

## ⚙️ Environment Variables

| Variable  | Description                    | Required |
|-----------|-------------------------------|----------|
| MONGO_URI | Full MongoDB connection string | ✅        |
| PORT      | HTTP port (default: 3000)      | ❌        |

---

## 📝 License
ISC — Built by **RICHARD Essilfie, DevOps Engineer**
