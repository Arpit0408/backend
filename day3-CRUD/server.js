import express from "express";

const app = express();
app.use(express.json());
let port = 3000;

let users = [];

app.get("/", (req, res) => {
  res.send(users);
});

app.post("/create", (req, res) => {
  users.push(req.body);
  res.send(users);
});

// delete
app.delete("/delete/:id", (req, res) => {
  let { id } = req.params;

  let userData = users.filter((val) => val.id !== id);
  console.log(userData);
  users = userData;
  res.send(users);
});

// update
app.put("/update/:id", (req, res) => {
  let { id } = req.params;
  let { name } = req.body;
  let { address } = req.body;

  let updatedUser = users.map((val) =>
    val.id === id ? { ...val, name, address } : val,
  );
  res.send(updatedUser);
});

app.listen(port, () => {
  console.log(`server is running at ${port}`);
});
