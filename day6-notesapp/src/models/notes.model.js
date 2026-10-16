const mongoose = require("mongoose");

const notesSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    unique: true,
  },
  description: {
    type: String,
    required: true,
    minlength: ["20", "Enter the description with atleast 20 charecters"],
  },
});

const notesModel = mongoose.model("notes", notesSchema);
module.exports = notesModel;
