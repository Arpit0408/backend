const mongoose = require("mongoose");

const connectdb = async () => {
  const url =
    "mongodb+srv://cohort3arpit:cohort3arpit@cohortcluster.qu4r24p.mongodb.net/";
  try {
    await mongoose.connect(url);
    console.log("db connected");
  } catch (error) {
    console.log(error);
  }
};

module.exports = connectdb;
