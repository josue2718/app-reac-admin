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
                const isActive = p.active;
                const buttonText = isActive ? "Agregar al carrito" : "No disponible";

                return (
                    <div key={p.id} className="card">
                        {/* Imagen de fondo */}
                        <div
                            className="card-header"
                            style={{ backgroundImage: `url(${p.image})` }}
                        >
                            <div className="image-wrapper">
                                <img src={p.image} alt={p.title} />
                            </div>
                        </div>

                        {/* Contenido */}
                        <div className="card-body">
                            <h3>{p.title}</h3>
                            <p>{p.description}</p>
                            <p className="price">${p.price}</p>
                            <p className="branch"> {p.rating.rate}</p>
                            <p className="category">{p.category}</p>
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
