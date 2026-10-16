const multer = require("multer");
const path = require("path");
const uploadDir = path.join(__dirname, "../uploads");

// disk storage for local
const storageForLocal = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // size and ratio and format check kr sakte ho

    console.log("diskstorage me file", file);
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: storageForLocal });

module.exports = upload;
