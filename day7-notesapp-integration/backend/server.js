const app = require("./src/app");

let port = 2300;

app.listen(port, () => {
  console.log("the server is running on the port", port);
});
