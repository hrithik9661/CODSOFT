import { useState } from "react";
import api from "../services/api";

export default function EmployerDashboard() {
  const [job, setJob] = useState({});

  const postJob = async () => {
    await api.post("/jobs", job, {
      headers: { Authorization: localStorage.getItem("token") }
    });
    alert("Job Posted");
  };

  return (
    <div>
      <input placeholder="Title" onChange={e=>setJob({...job,title:e.target.value})}/>
      <input placeholder="Company" onChange={e=>setJob({...job,company:e.target.value})}/>
      <input placeholder="Location" onChange={e=>setJob({...job,location:e.target.value})}/>
      <textarea placeholder="Description" onChange={e=>setJob({...job,description:e.target.value})}/>
      <button onClick={postJob}>Post Job</button>
    </div>
  );
}
