const express = require("express");
const connectdb = require("./config/db");
const NotesModel = require("./models/note.model");

const app = express();

app.use(express.json());

connectdb();

app.post("/create", async (req, res) => {
  let { title, description } = req.body;

  const newNote = await NotesModel.create({
    title,
    description,
  });

  res.send({
    success: true,
    message: "Note created successfully",
    data: newNote,
  });
});

app.get("/", (req, res) => {
  res.send("connected with db");
});

module.exports = app;
