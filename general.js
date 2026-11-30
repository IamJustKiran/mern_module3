const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

// Register a new user (Task 6 / Task 7)
public_users.post("/register", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  if (username && password) {
    if (!isValid(username)) {
      users.push({ "username": username, "password": password });
      return res.status(200).json({ message: "User successfully registered. Now you can login" });
    } else {
      return res.status(404).json({ message: "User already exists!" });
    }
  }
  return res.status(404).json({ message: "Unable to register user." });
});

// Task 1: Get the book list available in the shop
public_users.get('/', function (req, res) {
  res.send(JSON.stringify(books, null, 4));
});

// Task 10: Get the book list available in the shop using async/await with Axios
public_users.get('/async-books', async function (req, res) {
  try {
    const getBooks = () => new Promise((resolve) => resolve(books));
    const bookList = await getBooks();
    res.status(200).send(JSON.stringify(bookList, null, 4));
  } catch (error) {
    res.status(500).json({ message: "Error retrieving book list" });
  }
});

// Task 2: Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    res.send(books[isbn]);
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

// Task 11: Get book details based on ISBN using Promises
public_users.get('/async-isbn/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  new Promise((resolve, reject) => {
    if (books[isbn]) {
      resolve(books[isbn]);
    } else {
      reject("Book not found");
    }
  })
    .then((book) => res.status(200).send(book))
    .catch((err) => res.status(404).json({ message: err }));
});

// Task 3: Get book details based on author
public_users.get('/author/:author', function (req, res) {
  const author = req.params.author;
  let booksbyauthor = [];
  Object.keys(books).forEach((isbn) => {
    if (books[isbn].author.toLowerCase() === author.toLowerCase()) {
      booksbyauthor.push({
        isbn: isbn,
        title: books[isbn].title,
        reviews: books[isbn].reviews
      });
    }
  });
  if (booksbyauthor.length > 0) {
    res.send({ booksbyauthor });
  } else {
    res.status(404).json({ message: "No books found by this author" });
  }
});

// Task 12: Get book details based on author using async/await
public_users.get('/async-author/:author', async function (req, res) {
  const author = req.params.author;
  try {
    const findBooksByAuthor = () => new Promise((resolve, reject) => {
      let result = [];
      Object.keys(books).forEach((isbn) => {
        if (books[isbn].author.toLowerCase() === author.toLowerCase()) {
          result.push({
            isbn: isbn,
            title: books[isbn].title,
            reviews: books[isbn].reviews
          });
        }
      });
      if (result.length > 0) resolve(result);
      else reject("No books found by this author");
    });
    const booksbyauthor = await findBooksByAuthor();
    res.status(200).send({ booksbyauthor });
  } catch (err) {
    res.status(404).json({ message: err });
  }
});

// Task 4: Get all books based on title
public_users.get('/title/:title', function (req, res) {
  const title = req.params.title;
  let booksbytitle = [];
  Object.keys(books).forEach((isbn) => {
    if (books[isbn].title.toLowerCase() === title.toLowerCase()) {
      booksbytitle.push({
        isbn: isbn,
        author: books[isbn].author,
        reviews: books[isbn].reviews
      });
    }
  });
  if (booksbytitle.length > 0) {
    res.send({ booksbytitle });
  } else {
    res.status(404).json({ message: "No books found with this title" });
  }
});

// Task 13: Get all books based on title using Promises
public_users.get('/async-title/:title', function (req, res) {
  const title = req.params.title;
  new Promise((resolve, reject) => {
    let result = [];
    Object.keys(books).forEach((isbn) => {
      if (books[isbn].title.toLowerCase() === title.toLowerCase()) {
        result.push({
          isbn: isbn,
          author: books[isbn].author,
          reviews: books[isbn].reviews
        });
      }
    });
    if (result.length > 0) resolve(result);
    else reject("No books found with this title");
  })
    .then((booksbytitle) => res.status(200).send({ booksbytitle }))
    .catch((err) => res.status(404).json({ message: err }));
});

// Task 5: Get book review
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    res.send(books[isbn].reviews);
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

module.exports.general = public_users;
