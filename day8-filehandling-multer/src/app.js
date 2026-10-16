const express = require("express");
const fileRoute = require("./routes/file.routes");

const app = express();

app.use(express.json());
app.use("/file", fileRoute);
app.get("/", (req, res) => {
  res.send("backend running successfully");
});

module.exports = app;
