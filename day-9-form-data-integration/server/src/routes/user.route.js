const express = require("express");
const { create } = require("../controller/user.controller");
const upload = require("../config/multer.config");

const router = express.Router();

// router.post("/register", upload.single("profile"), create);
router.post("/register", upload.array("images", 5), create);

module.exports = router;
