const mongoose = require("mongoose");

const ApplicationSchema = new mongoose.Schema({
  jobId: mongoose.Schema.Types.ObjectId,
  candidateId: mongoose.Schema.Types.ObjectId,
  resume: String,
  appliedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Application", ApplicationSchema);
