import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../css/login.css";
import Loader from "../../components/load";
import Alert from "../../components/alerts.jsx";
function App() {
  const navigate = useNavigate();
  const [user, setUser] = useState("");       // tu input "user"
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [alert, setAlert] = useState({ message: "", type: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const apiUrl = import.meta.env.VITE_API_URL;
  const togglePassword = () => setShowPass((s) => !s);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setAlert({ message: "", type: "" });
    setLoading(true);

    try {
      const res = await fetch(`${apiUrl}/api/Auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "ngrok-skip-browser-warning": "true",
        },
        body: JSON.stringify({ email: user, password }),
      });

      if (res.status === 200) {
        // opcional: si regresa token
        const data = await res.json();
        localStorage.setItem("token", data.token);
        setAlert({ message: "Inicio de sesión exitoso", type: "success" });
        navigate("/admin/home", { replace: true });
        
        return;
      }

    } catch (err) {
        setAlert({ message: "Ocurrió un error", type: "error" });
      console.log("Ocurrió un error:", err);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    {alert.message && (
  <Alert message={alert.message} type={alert.type} />
)}
      {loading && <Loader />}

      <div className="container" id="container">
        <div className="form-container sign-in">
          <form id="formlogin" onSubmit={onSubmit}>
            <h1>Iniciar Sesión</h1>
            <span>Usa tu usuario y contraseña</span>

            <input
              type="text"
              placeholder="user"
              name="user"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              required
            />

            <div className="input-password">
              <input
                type={showPass ? "text" : "password"}
                placeholder="Contraseña"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="button" onClick={togglePassword} aria-label="Mostrar/Ocultar contraseña">
                <i className={`fa-solid ${showPass ? "fa-eye-slash" : "fa-eye"}`} />
              </button>
            </div>

            {error && <div className="error-text">{error}</div>}

            <a href="#">¿Olvidaste tu contraseña?</a>
            <button type="submit" disabled={loading}>
              {loading ? "Entrando..." : "Entrar"}
            </button>
          </form>
        </div>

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
