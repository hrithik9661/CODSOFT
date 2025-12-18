import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

export default function QuizList() {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    api.get("/quizzes").then(res => setQuizzes(res.data));
  }, []);

  return (
    <div>
      <h2>Available Quizzes</h2>
      {quizzes.map(q => (
        <div key={q._id}>
          <h3>{q.title}</h3>
          <Link to={`/quiz/${q._id}`}>Take Quiz</Link>
        </div>
      ))}
    </div>
  );
}
