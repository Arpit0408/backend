import app from "./src/app.js";
import dotenv from "dotenv";
import connectDb from "./src/config/db.config.js";
dotenv.config({ quiet: true });

const PORT = process.env.PORT || 2300;

connectDb();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
