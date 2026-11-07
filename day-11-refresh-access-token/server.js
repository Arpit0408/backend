import app from "./app/app.js";
import { ConnectDB } from "./config/db.js";

ConnectDB();

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
