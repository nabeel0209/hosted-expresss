const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json("Hello from Express");
});

const users = [
  {
    name: "Nabeel",
    age: 23,
  },
  {
    name: "Faakhir",
    age: 12,
  },
];

app.get("/users", (req, res) => {
  res.json(users);
});



module.exports = app;