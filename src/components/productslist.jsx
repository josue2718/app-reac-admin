import { useState, useEffect } from 'react'
import '../css/list.css'
import Loader from '../components/load.jsx'

function Load() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loader, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedActivo, setSelectedActivo] = useState('');
  const apiUrl = import.meta.env.VITE_API_URL;
  useEffect(() => {
    setLoading(true);
     
        fetch(`${apiUrl}/api/Restaurantes`, {
          headers: {
            Accept: "application/json",
            "ngrok-skip-browser-warning": "true",
          },
        })
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const result = products.filter((p) => {
      const matchSearch =
        p.title.toLowerCase().includes(search.toLowerCase())

      const matchCategory =
        !selectedCategory || p.category === selectedCategory;

      const matchActivo =
        !selectedActivo || p.active.toString() === selectedActivo;

      return matchSearch && matchCategory && matchActivo;
    });

    setFilteredProducts(result);
  }, [search, selectedCategory, selectedActivo, products]);

  return (
    <>
      {loader && (
        <Loader />
      )}
      <div className="table-data-product">
        <div className="order">
          <div className="head">
            <h3>Productos</h3>

            {/*  Buscador */}
            <div className="form-input">
              <input type="search" placeholder="Buscar..." id="buscador" value={search}
                onChange={(e) => setSearch(e.target.value)} />
              <button type="submit" className="search-btn">
                <i className='bx bx-search'></i>
              </button>
            </div>

            {/*  Categoría */}
            <div>
              <label htmlFor="buscadorcatgory" className="form-label">Selecciona la categoría</label>
              <select className="form-select" name="category_id" id="buscadorcatgory"  value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)} required>
                <option value="">Todas</option>
                {[...new Set(products.map(p => p.category).filter(Boolean))].map((cat, i) => (
                  <option key={i} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/*  Sucursal */}
              <div>
              <label htmlFor="buscadorbranch" className="form-label">Activo</label>
              <select
                className="form-select"
                id="buscadorbranch"
                value={selectedActivo}
                onChange={(e) => setSelectedActivo(e.target.value)}
              >
                <option value="">Todas</option>
               {[...new Set(products.map(p => p.active))]
                  .map((estado, i) => (
                    <option key={i} value={estado}>
                      {estado ? 'Activo' : 'Inactivo'}
                    </option>
                ))}
              </select>
            </div>
          </div>

          {/*  Tabla de productos */}
          <table id="tablaProductos">
            <thead>
              <tr>
                <th>ID</th>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Descripción</th>
                <th>Precio</th>
                <th>Categoría</th>
                <th>Sucursal</th>
                <th>Status</th>
                <th>Activo</th>
                <th>Editar</th>
                <th>Eliminar</th>
              </tr>
            </thead>

             <tbody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td><img src={p.image} alt="Producto" /></td>
                    <td>{p.title}</td>
                    {p.description.length > 14
                      ? p.description.substring(0, 14) + "..."
                      : p.description}
                    <td>${p.price}</td>
                    <td>
                      <span className="badge bg-info text-dark">
                        {p.category || 'Sin categoría'}
                      </span>
                    </td>
                    <td>
                      <span className="badge bg-info text-dark">
                        {p.sucursal || 'Matriz'}
                      </span>
                    </td>
                    <td><span className={`badge ${p.active ? 'status activo' : 'status baja'}`}> {p.active ? 'Activo' : 'Desactivado'}</span></td>
                    <td>
                      <button type="button" className="btn update">
                        {p.active ? 'Desactivar' : 'Activar'}
                      </button>
                    </td>
                    <td>
                      <button className="btn update">Editar</button>
                    </td>
                    <td>
                      <button type="button" className="btn delete">Eliminar</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="11" style={{ textAlign: 'center' }}>
                    No se encontraron productos
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default Load
