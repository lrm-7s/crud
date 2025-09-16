// src/components/LoginForm.js
import { useState } from "react";
import Axios from "axios";
import Swal from "sweetalert2";

function LoginForm({ onLoginSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    Axios.post("http://localhost:3001/login", { username, password })
      .then((res) => {
        Swal.fire("✅ Éxito", res.data, "success");
        localStorage.setItem("isLoggedIn", "true");
        onLoginSuccess();
      })
      .catch((err) => {
        Swal.fire("❌ Error", err.response?.data || "Error de login", "error");
      });
  };

  return (
    <div className="container mt-5">
      <h2>Iniciar Sesión</h2>
      <div className="mb-3">
        <input type="text" className="form-control" placeholder="Usuario" onChange={(e) => setUsername(e.target.value)} />
      </div>
      <div className="mb-3">
        <input type="password" className="form-control" placeholder="Contraseña" onChange={(e) => setPassword(e.target.value)} />
      </div>
      <button className="btn btn-primary" onClick={login}>Entrar</button>
    </div>
  );
}

export default LoginForm;
