import { useState } from "react";
import api from "../services/api";

export default function Login() {
  const [form, setForm] = useState({});

  const login = async () => {
    const res = await api.post("/auth/login", form);
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", res.data.role);
    alert("Logged in");
  };

  return (
    <div>
      <input placeholder="Email" onChange={e=>setForm({...form,email:e.target.value})}/>
      <input placeholder="Password" type="password" onChange={e=>setForm({...form,password:e.target.value})}/>
      <button onClick={login}>Login</button>
    </div>
  );
}
