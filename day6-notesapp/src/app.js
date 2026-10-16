const express = require("express");
const connectdb = require("./config/db");
const notesRouter = require("./routes/notes.route.js");
const app = express();
connectdb();

app.use(express.json());
app.get("/", (req, res) => {
  res.send("home page");
});

app.use("/notes", notesRouter);
module.exports = app;
