const express = require("express");
const multer = require("multer");
const Application = require("../models/Application");
const auth = require("../middleware/authMiddleware");

const upload = multer({ dest: "uploads/" });
const router = express.Router();

router.post("/", auth, upload.single("resume"), async (req, res) => {
  const app = new Application({
    jobId: req.body.jobId,
    candidateId: req.user.id,
    resume: req.file.filename
  });
  await app.save();
  res.json("Applied");
});

module.exports = router;
