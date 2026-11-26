
const express = require('express');
const axios = require('axios');

let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;

const public_users = express.Router();

// User Registration
public_users.post("/register", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  if (username && password) {
    if (!isValid(username)) {
      users.push({ username: username, password: password });
      return res.status(200).json({
        message: "User successfully registered. Now you can login"
      });
    } else {
      return res.status(409).json({
        message: "Username already exists"
      });
    }
  }

  return res.status(400).json({
    message: "Username and password are required"
  });
});

// Get all books
public_users.get('/', function (req, res) {
  return res.status(200).json(books);
});

// Get book details by ISBN
public_users.get('/isbn/:isbn', function (req, res) {
  const isbn = req.params.isbn;

  if (books[isbn]) {
    return res.status(200).json(books[isbn]);
  }

  return res.status(404).json({
    message: "Book not found"
  });
});

// Task 11: Get book details by ISBN using Axios and async/await
public_users.get('/isbn/:isbn/async', async (req, res) => {
  try {
    const response = await axios.get(
      'http://localhost:5000/isbn/' + req.params.isbn
    );

    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(404).json({
      message: "Book not found"
    });
  }
});

// Get books by author
public_users.get('/author/:author', function (req, res) {
  const author = req.params.author.toLowerCase();
  const result = [];

  for (let key of Object.keys(books)) {
    if (books[key].author.toLowerCase() === author) {
      result.push(books[key]);
    }
  }

  return res.status(200).json(result);
});

// Get books by title
public_users.get('/title/:title', function (req, res) {
  const title = req.params.title.toLowerCase();
  const result = [];

  for (let key of Object.keys(books)) {
    if (books[key].title.toLowerCase() === title) {
      result.push(books[key]);
    }
  }

  return res.status(200).json(result);
});

// Get book reviews
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;

  if (books[isbn]) {
    return res.status(200).json(books[isbn].reviews);
  }

  return res.status(404).json({
    message: "Book not found"
  });
});

module.exports.general = public_users;
