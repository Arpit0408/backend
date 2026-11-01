import express from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

const app = express();
app.use(express.json());
dotenv.config();

app.get("/api", (req, res) => {
  res.status(200).json({
    message: "Welcome to the authentication API",
  });
});

app.post("/register", (req, res) => {
  console.log(req.body);
  const { email, name, password } = req.body;
  const token = jwt.sign(
    {
      name,
      email,
    },
    process.env.JWT_SECRET,
  );
  res.send(`${name} is registered sucessfully - ${token}`);
});

export default app;
