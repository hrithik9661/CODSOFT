const mongoose = require("mongoose");

const JobSchema = new mongoose.Schema({
  title: String,
  description: String,
  company: String,
  location: String,
  postedBy: mongoose.Schema.Types.ObjectId
});

module.exports = mongoose.model("Job", JobSchema);
