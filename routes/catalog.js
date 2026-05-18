const express = require("express");

const router = express.Router();

const Author = require("../models/author");
const Book = require("../models/book");
const Genre = require("../models/genre");
const BookInstance = require("../models/bookinstance");

router.get("/", function (req, res) {
  res.send("Catalog Home Page");
});

router.get("/books", async function (req, res) {
  try {
    const books = await Book.find()
      .populate("author")
      .populate("genre");

    res.json(books);
  } catch (err) {
    console.log(err);

    res.status(500).send("Server Error");
  }
});

router.get("/book/:id", async function (req, res) {
  try {
    const book = await Book.findById(req.params.id)
      .populate("author")
      .populate("genre");

    res.json(book);
  } catch (err) {
    console.log(err);

    res.status(500).send("Server Error");
  }
});

router.get("/authors", async function (req, res) {
  try {
    const authors = await Author.find();

    res.json(authors);
  } catch (err) {
    console.log(err);

    res.status(500).send("Server Error");
  }
});

router.get("/author/:id", async function (req, res) {
  try {
    const author = await Author.findById(req.params.id);

    res.json(author);
  } catch (err) {
    console.log(err);

    res.status(500).send("Server Error");
  }
});

router.get("/genres", async function (req, res) {
  try {
    const genres = await Genre.find();

    res.json(genres);
  } catch (err) {
    console.log(err);

    res.status(500).send("Server Error");
  }
});

router.get("/genre/:id", async function (req, res) {
  try {
    const genre = await Genre.findById(req.params.id);

    res.json(genre);
  } catch (err) {
    console.log(err);

    res.status(500).send("Server Error");
  }
});

router.get("/bookinstances", async function (req, res) {
  try {
    const instances = await BookInstance.find()
      .populate({
        path: "book",
        populate: {
          path: "author",
        },
      });

    res.json(instances);
  } catch (err) {
    console.log(err);

    res.status(500).send("Server Error");
  }
});

router.get("/bookinstance/:id", async function (req, res) {
  try {
    const instance = await BookInstance.findById(req.params.id)
      .populate({
        path: "book",
        populate: {
          path: "author",
        },
      });

    res.json(instance);
  } catch (err) {
    console.log(err);

    res.status(500).send("Server Error");
  }
});

module.exports = router;