// src/components/RegisterForm.js
import { useState } from "react";
import Axios from "axios";
import Swal from "sweetalert2";

function RegisterForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const register = () => {
    Axios.post("http://localhost:3001/register", { username, password })
      .then((res) => {
        Swal.fire("✅ Registrado", res.data, "success");
      })
      .catch((err) => {
        Swal.fire("❌ Error", err.response?.data || "Error de registro", "error");
      });
  };

  return (
    <div className="container mt-5">
      <h2>Registrarse</h2>
      <div className="mb-3">
        <input type="text" className="form-control" placeholder="Usuario" onChange={(e) => setUsername(e.target.value)} />
      </div>
      <div className="mb-3">
        <input type="password" className="form-control" placeholder="Contraseña" onChange={(e) => setPassword(e.target.value)} />
      </div>
      <button className="btn btn-success" onClick={register}>Registrarse</button>
    </div>
  );
}

export default RegisterForm;
