import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.get("/jobs").then(res => setJobs(res.data));
  }, []);

  // search filter
  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.company.toLowerCase().includes(search.toLowerCase()) ||
    job.location?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Job Listings</h2>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search by title, company, location"
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ padding: "8px", width: "100%", marginBottom: "20px" }}
      />

      {/* Job Cards */}
      {filteredJobs.length === 0 && <p>No jobs found</p>}

      {filteredJobs.map(job => (
        <div
          key={job._id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "10px"
          }}
        >
          <h3>{job.title}</h3>
          <p><b>Company:</b> {job.company}</p>
          <p><b>Location:</b> {job.location}</p>

          {/* View Job Detail */}
          <Link to={`/jobs/${job._id}`}>
            <button style={{ marginRight: "10px" }}>
              View Details
            </button>
          </Link>

          {/* Apply Button (candidate) */}
          <Link to={`/jobs/${job._id}`}>
            <button>Apply</button>
          </Link>
        </div>
      ))}
    </div>
  );
}
