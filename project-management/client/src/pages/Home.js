import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/projects")
      .then(res => setProjects(res.data));
  }, []);

  return (
    <div>
      <h1>Projects</h1>
      <Link to="/add-project">Add Project</Link>

      {projects.map(p => (
        <div key={p._id}>
          <h3>{p.name}</h3>
          <Link to={`/project/${p._id}`}>View Tasks</Link>
        </div>
      ))}
    </div>
  );
}

export default Home;
