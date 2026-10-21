const create = (req, res) => {
  console.log(req.body, req.files);
  res.send("created");
};

module.exports = { create };
