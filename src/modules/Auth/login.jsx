import { useState } from "react";
import "../../css/login.css";
import Loader from "../../components/load";

function App() {
  const togglePassword = () => {
    const passwordField = document.getElementById("password");
    const eyeIcon = document.getElementById("eyeIcon");
    if (passwordField.type === "password") {
      passwordField.type = "text";
      eyeIcon.classList.remove("fa-eye");
      eyeIcon.classList.add("fa-eye-slash");
    } else {
      passwordField.type = "password";
      eyeIcon.classList.remove("fa-eye-slash");
      eyeIcon.classList.add("fa-eye");
    }
  };

  return (
    <>
      {/* <Loader /> */}

      <div className="container" id="container">
        {/* Login Form */}
        <div className="form-container sign-in">
          <form id="formlogin">
            <h1>Iniciar Sesión</h1>
            <span>Usa tu usuario y contraseña</span>

            <input type="text" placeholder="user" name="user" required />

            <div className="input-password">
              <input
                type="password"
                placeholder="Contraseña"
                id="password"
                name="password"
                required
              />
              <button type="button" onClick={togglePassword}>
                <i className="fa-solid fa-eye" id="eyeIcon"></i>
              </button>
            </div>

            <a href="#">¿Olvidaste tu contraseña?</a>
            <button type="submit">Entrar</button>
          </form>
        </div>

        {/* Toggle Panel */}
        <div className="toggle-container">
          <div className="toggle">
            <div className="toggle-panel toggle-right">
              <img src="dist/assets/logobato1.jpg" alt="Logo" />
              <h1>¡Bienvenido!</h1>
          
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
