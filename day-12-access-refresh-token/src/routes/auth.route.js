import { Router } from "express";

const router = Router();

router.get("/register", async (req, res) => {
  res.send("registred");
});

export default router;
