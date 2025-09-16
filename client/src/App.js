import './App.css';
import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import EmpleadoManager from './EmpleadoManager';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const status = localStorage.getItem("isLoggedIn");
    if (status === "true") {
      setIsLoggedIn(true);
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    Swal.fire("✅ Has cerrado sesión", "", "success");
  };

  return (
    <div className="App">
      {isLoggedIn ? (
        <div>
          <button className="btn btn-secondary m-3" onClick={logout}>Cerrar Sesión</button>
          <EmpleadoManager />
        </div>
      ) : (
        <div className="container">
          <LoginForm onLoginSuccess={() => setIsLoggedIn(true)} />
          <hr />
          <RegisterForm />
        </div>
      )}
    </div>
  );
}

export default App;
