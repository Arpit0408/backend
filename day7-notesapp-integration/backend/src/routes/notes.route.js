const express = require("express");
const {
  createNotesController,
  getAllNotesController,
  deleteNotesController,
  findOneNoteController,
  updateNotesController,
} = require("../controllers/notes.controller.js");

const router = express.Router();

// CREATE.
router.post("/create", createNotesController);

// get all notes
router.get("/notes", getAllNotesController);

// delete notes
router.delete("/delete/:id", deleteNotesController);

// find one note
router.get("/note/:id", findOneNoteController);

// update note
router.put("/update/:id", updateNotesController);

module.exports = router;
