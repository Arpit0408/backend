import express from "express";
import {
  getUrl,
  createShortUrl,
  redirectUrl,
  deleteUrl,
} from "../controllers/url.controller.js";

const router = express.Router();

router.post("/", createShortUrl);

router.get("/", getUrl);

router.get("/:shortCode", redirectUrl);

router.delete("/:shortCode", deleteUrl);

export default router;
