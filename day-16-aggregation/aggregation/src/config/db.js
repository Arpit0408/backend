import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export async function connectDB() {
  const mongoUri =
    process.env.MONGO_URI ||
    "mongodb+srv://cohort3arpit:cohort3arpit@cohortcluster.qu4r24p.mongodb.net/aggregation_pipeline_class";

  await mongoose.connect(mongoUri);

  return mongoose.connection;
}
