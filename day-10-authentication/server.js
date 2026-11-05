import app from "./app/app.js";
import { ConnectDB } from "./config/db.js";

const PORT = 3000;

await ConnectDB()

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
