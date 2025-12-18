import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <h1>Online Quiz Maker</h1>
      <Link to="/create">Create Quiz</Link>
      <br />
      <Link to="/quizzes">Take Quiz</Link>
    </div>
  );
}
