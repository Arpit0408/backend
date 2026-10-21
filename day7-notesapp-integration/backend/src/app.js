const express = require("express");
const connectdb = require("./config/db");
const notesRouter = require("./routes/notes.route.js");
const cors = require("cors");

const app = express();
connectdb();
app.use(cors({ origin: "http://localhost:5173" }));

app.use(express.json());

app.use("/notes", notesRouter);
module.exports = app;
