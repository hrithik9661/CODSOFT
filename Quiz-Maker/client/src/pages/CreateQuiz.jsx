import { useState } from "react";
import api from "../services/api";

export default function CreateQuiz() {
  const [title, setTitle] = useState("");

  const createQuiz = async () => {
    await api.post("/quizzes", {
      title,
      questions: []
    });
    alert("Quiz Created");
  };

  return (
    <div>
      <h2>Create Quiz</h2>
      <input onChange={e => setTitle(e.target.value)} placeholder="Quiz title" />
      <button onClick={createQuiz}>Save</button>
    </div>
  );
}
