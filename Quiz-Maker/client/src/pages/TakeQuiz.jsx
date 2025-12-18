import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

export default function TakeQuiz() {
  const { id } = useParams();
  const [quiz, setQuiz] = useState(null);

  useEffect(() => {
    api.get(`/quizzes/${id}`).then(res => setQuiz(res.data));
  }, [id]);

  if (!quiz) return <p>Loading...</p>;

  return <h2>{quiz.title}</h2>;
}
