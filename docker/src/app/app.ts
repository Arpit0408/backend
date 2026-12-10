import express from "express";
import morgan from "morgan";

const app = express();
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Hello, World!",
  });
});

export default app;

// port mapping, bind mount, dokcer file run keyword, dev or prod ki laag file hoti h 