import { useEffect, useState } from "react";
import api from "../services/api";

export default function CandidateDashboard() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    api.get("/applications", {
      headers: {
        Authorization: localStorage.getItem("token")
      }
    })
    .then(res => setApplications(res.data))
    .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Candidate Dashboard</h2>
      <h4>My Applications</h4>

      {applications.length === 0 && <p>No applications yet</p>}

      {applications.map(app => (
        <div key={app._id} style={{ border: "1px solid #ccc", margin: "10px 0", padding: "10px" }}>
          <p><b>Job ID:</b> {app.jobId}</p>
          <p><b>Applied On:</b> {new Date(app.appliedAt).toDateString()}</p>
        </div>
      ))}
    </div>
  );
}
