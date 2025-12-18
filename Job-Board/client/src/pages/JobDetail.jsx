import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

export default function JobDetail() {
  const { id } = useParams();
  const [job, setJob] = useState({});

  useEffect(() => {
    api.get(`/jobs/${id}`).then(res => setJob(res.data));
  }, [id]);

  return (
    <div>
      <h1>{job.title}</h1>
      <p>{job.description}</p>
    </div>
  );
}
