const notesModel = require("../models/notes.model.js");

const createNotesController = async (req, res) => {
  try {
    let { title, description } = req.body;

    let notesModels = await notesModel.create({ title, description });
    res
      .status(201)
      .json({ message: "your note has been created", data: notesModels });
  } catch (err) {
    console.log(err.message);
  }
};

const getAllNotesController = async (req, res) => {
  try {
    const allNotes = await notesModel.find();
    res
      .status(200)
      .json({ message: "all notes fetched successfully", data: allNotes });
  } catch (error) {
    console.log(error.message);
  }
};

const deleteNotesController = async (req, res) => {
  try {
    const id = req.params.id;
    await notesModel.deleteOne({ _id: id });
    res.status(200).json({ message: "note deleted successfully" });
  } catch (err) {
    console.log(err.message);
  }
};

const findOneNoteController = async (req, res) => {
  try {
    const id = req.params.id;
    let note = await notesModel.findById(id);
    res.status(200).json({
      message: "Note fetched successfully",
      data: note,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

const updateNotesController = async (req, res) => {
  try {
    const id = req.params.id;
    const { title, description } = req.body;

    const updatedNote = await notesModel.findByIdAndUpdate(
      id,
      { title, description },
      { new: true }
    );

    res.status(200).json({
      message: "Note updated successfully",
      data: updatedNote,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = {
  createNotesController,
  getAllNotesController,
  deleteNotesController,
  findOneNoteController,
  updateNotesController,
};
