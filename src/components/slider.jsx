import { useEffect, useState } from 'react';
import '../css/slider.css'

function slider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fade, setFade] = useState(false);
  const apiUrl = import.meta.env.VITE_API_URL;
  // Obtener productos de la API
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

  // Cambio automático cada 3 segundos
  useEffect(() => {
    if (products.length === 0) return;

    const interval = setInterval(() => {
      setFade(true); // Inicia fade out
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length);
        setFade(false); // Fade in
      }, 500); // duración del fade en ms
    }, 3000);

    return () => clearInterval(interval);
  }, [products]);

  // Funciones para botones
  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? products.length - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length);
  
  };

  if (loading) {
    return <div className="slider-container">Cargando productos...</div>;
  }

  if (products.length === 0) {
    return <div className="slider-container">No hay productos disponibles</div>;
  }

  return (

    <>
      <div className="slider-container" id="esp" >
        <div className={`slider ${fade ? "fade" : ""}`}>
          <div className='slider-container-2'>
            <img
              src={products[currentIndex].url_img}
              alt={products[currentIndex].nombre}
            />
            {/* Info del producto */}
            <div className="slider-info">
              <h2>{products[currentIndex].nombre}</h2>
              <h3>{products[currentIndex].id_categoria}</h3>
              <p>{products[currentIndex].descripcion}</p>
              <p className="price">{products[currentIndex].ubicacion}</p>
              <p className="branch">{products[currentIndex].horario}</p>
            </div>
          </div>
        </div>


        {/* Botón anterior */}
        <button className="slider-button prev" onClick={prevSlide}>‹</button>

        {/* Botón siguiente */}
        <button className="slider-button next" onClick={nextSlide}>›</button>

        {/* Indicadores */}
        <div className="slider-dots">
          {products.map((_, index) => (
            <div
              key={index}
              className={index === currentIndex ? 'active' : ''}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default slider;
