import express from "express";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import { apiRouter } from "../routes/index.routes.js";

const app = express();

app.disable("x-powered-by");
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(cookieParser());

app.use("/api/v1", apiRouter);

export default app;
