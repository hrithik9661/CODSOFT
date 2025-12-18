import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

function ProjectDetails() {
  const { id } = useParams();
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    const loadTasks = async () => {
      const res = await axios.get(`http://localhost:5000/api/tasks/${id}`);
      setTasks(res.data);
    };

    loadTasks();
  }, [id]);

  const addTask = async () => {
    await axios.post("http://localhost:5000/api/tasks", {
      projectId: id,
      title,
    });
    setTitle("");

    // reload tasks after adding
    const res = await axios.get(`http://localhost:5000/api/tasks/${id}`);
    setTasks(res.data);
  };

  return (
    <div>
      <h2>Tasks</h2>

      <input
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={addTask}>Add Task</button>

      {tasks.map((t) => (
        <div key={t._id}>
          <p>{t.title} - {t.status}</p>
        </div>
      ))}
    </div>
  );
}

export default ProjectDetails;
