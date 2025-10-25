import { Routes, Route, Link } from "react-router-dom";
import Login from "./modules/Auth/login";
import Home from "./modules/home/home";
import Lanigpage from "./pages/lanigpage";
import Compras from "./pages/compras";
import Productos from "./modules/productos/products";

function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>404</h1>
      <p>Página no encontrada</p>
      <Link to="/">Volver al inicio</Link>
    </div>
  );
}

function App() {
  return (
    <div>
      {/* Menú de navegación */}
      <nav>
        <Link to="/"></Link>
      </nav>
      <nav>
        <Link to="/home"></Link>
      </nav>
      <nav>
        <Link to="/buy"></Link>
      </nav>
      <nav>
        <Link to="/admin/product"></Link>
      </nav>
      {/* Rutas */}
      <Routes>
        <Route path="/" element={<Lanigpage />} />
        <Route path="/admin" element={<Login />} />
        <Route path="/admin/home" element={<Home />} />
        <Route path="/shop" element={<Compras />} />
        <Route path="/admin/product" element={<Productos />}/>
        {/* Ruta para páginas inexistentes */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
