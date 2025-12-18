import { useState } from "react";
import axios from "axios";

function AddProject() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/projects", {
      name,
      description
    });
    alert("Project Added");
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Project Name" onChange={e => setName(e.target.value)} />
      <textarea placeholder="Description" onChange={e => setDescription(e.target.value)} />
      <button>Add</button>
    </form>
  );
}

export default AddProject;
