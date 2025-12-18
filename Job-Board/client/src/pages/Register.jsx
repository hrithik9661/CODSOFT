import { useState } from "react";
import api from "../services/api";

export default function Register() {
  const [form, setForm] = useState({});

  const submit = async () => {
    await api.post("/auth/register", form);
    alert("Registered");
  };

  return (
    <div>
      <input placeholder="Name" onChange={e=>setForm({...form,name:e.target.value})}/>
      <input placeholder="Email" onChange={e=>setForm({...form,email:e.target.value})}/>
      <input placeholder="Password" type="password" onChange={e=>setForm({...form,password:e.target.value})}/>
      <select onChange={e=>setForm({...form,role:e.target.value})}>
        <option>candidate</option>
        <option>employer</option>
      </select>
      <button onClick={submit}>Register</button>
    </div>
  );
}
