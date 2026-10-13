const http = require("http");

let server = http.createServer((req, res) => {
  res.end("hello world");
});

server.listen(2300, () => {
  console.log("server is running on  2300");
});
