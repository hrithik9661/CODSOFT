import mongoose from "mongoose";

const quizSchema = new mongoose.Schema({
  title: String,
  questions: [
    {
      question: String,
      options: [String],
      correctAnswer: Number
    }
  ]
});

export default mongoose.model("Quiz", quizSchema);
