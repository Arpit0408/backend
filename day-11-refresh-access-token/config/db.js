import mongoose from "mongoose";
import config from "./config.js";

export async function ConnectDB() {
  try {
    await mongoose.connect(config.MONGO_URI);
    console.log("connected to db");
  } catch (error) {
    console.log(error);
  }
}
