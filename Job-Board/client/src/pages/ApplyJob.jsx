import api from "../services/api";

export default function ApplyJob({ jobId }) {
  const apply = async (e) => {
    const data = new FormData();
    data.append("jobId", jobId);
    data.append("resume", e.target.files[0]);

    await api.post("/applications", data, {
      headers: { Authorization: localStorage.getItem("token") }
    });
    alert("Applied");
  };

  return <input type="file" onChange={apply} />;
}
