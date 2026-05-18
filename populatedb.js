require("dotenv").config();
const mongoose = require("mongoose");

const Author = require("./models/author");
const Book = require("./models/book");
const Genre = require("./models/genre");
const BookInstance = require("./models/bookinstance");

async function main() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB");

  await Author.deleteMany({});
  await Book.deleteMany({});
  await Genre.deleteMany({});
  await BookInstance.deleteMany({});

  const fantasy = await Genre.create({ name: "Fantasy" });
  const science = await Genre.create({ name: "Science Fiction" });

  const author = await Author.create({
    first_name: "J.K.",
    family_name: "Rowling",
    date_of_birth: new Date("1965-07-31"),
  });

  const book = await Book.create({
    title: "Harry Potter and the Philosopher's Stone",
    author: author._id,
    summary: "A young wizard discovers his magical heritage.",
    isbn: "9780747532699",
    genre: [fantasy._id],
  });

  await BookInstance.create({
    book: book._id,
    imprint: "First edition",
    status: "Available",
    due_back: new Date(),
  });

  console.log("Database populated");
  await mongoose.connection.close();
}

main().catch((err) => {
  console.error(err);
  mongoose.connection.close();
});