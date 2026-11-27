import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";

const MONGO_URI =
  "mongodb+srv://cohort3arpit:cohort3arpit@cohortcluster.qu4r24p.mongodb.net/aggregation_casestudy";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function seedMovies() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB:", mongoose.connection.name);

    const filePath = path.join(__dirname, "data", "sample_mflix.movies.json");
    const rawData = fs.readFileSync(filePath, "utf8");

    // EJSON.parse() $oid aur $date ko proper ObjectId aur Date banata hai
    const { EJSON } = mongoose.mongo.BSON;
    const movies = EJSON.parse(rawData);
    console.log(`Parsed ${movies.length} movies`);

    const moviesCollection = mongoose.connection.db.collection("movies");

    // Purana data clear karne ke liye (optional)
    await moviesCollection.deleteMany({});

    // 21,349 docs ko 1000-1000 ke batches mein insert karein
    const batchSize = 1000;
    let inserted = 0;

    for (let i = 0; i < movies.length; i += batchSize) {
      const batch = movies.slice(i, i + batchSize);
      const res = await moviesCollection.insertMany(batch, { ordered: false });
      inserted += res.insertedCount;
      console.log(`Inserted: ${inserted}/${movies.length}`);
    }

    console.log("Movies seed complete!");
  } catch (err) {
    console.error("Seed failed:", err);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

seedMovies();
