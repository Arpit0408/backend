import dotenv from "dotenv";

dotenv.config({ path: "src/.env" });

const config = {
  MONGO_URI:
    process.env.MONGO_URI ||
    "mongodb+srv://cohort3arpit:cohort3arpit@cohortcluster.qu4r24p.mongodb.net/",
  PORT: process.env.PORT || 3000,
  ACCESS_TOKEN: process.env.ACCESS_TOKEN,
  REFRESH_TOKEN: process.env.REFRESH_TOKEN,
};

export default config;
