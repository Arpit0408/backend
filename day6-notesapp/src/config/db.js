const mongoose = require("mongoose");

const connectdb = async () => {
  const url = "mongodb://localhost:27017/notes-app";
  try {
    await mongoose.connect(url);
    console.log("db connected");
  } catch (error) {
    console.log(error.message);
  }
};

module.exports = connectdb;
