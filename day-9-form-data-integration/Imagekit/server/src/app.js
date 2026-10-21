import express from "express";
import postRoutes from "./routes/post.router.js";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.use("/post", postRoutes);

export default app;
