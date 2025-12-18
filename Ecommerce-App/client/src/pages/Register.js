import axios from "axios";
import { useState } from "react";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerUser = async () => {
    await axios.post("http://localhost:5000/users/register", {
      name, email, password
    });
    alert("Registered Successfully");
  };

  return (
    <div>
      <h1>Register</h1>
      <input placeholder="Name" onChange={e => setName(e.target.value)} />
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password"
        onChange={e => setPassword(e.target.value)} />
      <button onClick={registerUser}>Register</button>
    </div>
  );
}

export default Register;
