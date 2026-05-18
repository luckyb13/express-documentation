const express = require("express");

const router = express.Router();

router.get("/", function (req, res) {
  res.send("Users Home Page");
});

router.get("/profile", function (req, res) {
  res.send("User Profile Page");
});

module.exports = router;