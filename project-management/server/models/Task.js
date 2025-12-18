import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Project",
  },
  title: String,
  description: String,
  deadline: Date,
  status: {
    type: String,
    default: "Todo",
  },
});

export default mongoose.model("Task", taskSchema);
