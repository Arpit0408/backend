import dotenv from "dotenv";

dotenv.config();

const config = {
  MONGO_URI:
    process.env.MONGO_URI ||
    "mongodb+srv://cohort3arpit:cohort3arpit@cohortcluster.qu4r24p.mongodb.net/",
  PORT: process.env.PORT || 3000,
};

export default config;
