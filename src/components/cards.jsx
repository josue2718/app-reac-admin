// Home.jsx
import { useState } from "react";
import "../css/client.css";
import logo from "../../public/img/Logo.svg";
function Cards({ products }) {
    // Estado para manejar qué productos están activos/agregados
    const [activeButtons, setActiveButtons] = useState({});

    console.log(products)

    return (
        <div className="cards_list">
            {products.map((p) => {
                const isActive = p.activo;
                const buttonText = isActive ? "Disponible en la app" : "No disponible";

                return (
                    <div key={p.id} className="card">
                        {/* Imagen de fondo */}
                        <div
                            className="card-header"
                            style={{ backgroundImage: `url(${p.url_img})` }}
                        >
                            <div className="image-wrapper">
                                <img src={p.url_img} alt={p.title} />
                            </div>
                        </div>

                        {/* Contenido */}
                        <div className="card-body">
                            <h3>{p.nombre}</h3>
                            <p>{p.descripcion}</p>
                            <p className="price">{p.ciudad}</p>
                            <p className="branch"> {p.horario}</p>
                            <p className="category">{p.ubicacion}</p>
                            <br />
                            <button
                                className={`btn ${isActive ? "active" : "inactive"}`}>
                                {buttonText}
                            </button>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default Cards;
