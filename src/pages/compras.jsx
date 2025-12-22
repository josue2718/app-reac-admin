
import { useState, useEffect } from "react";
import logo from "../../public/img/Logo.svg";
import ProductList from '../components/cards.jsx';
import Load from '../components/load.jsx'
import { meta } from "@eslint/js";

function Compra() {
    useEffect(() => {
  document.title = "Productos | Mi Tienda"; // 👈 título de la pestaña
}, []);
    const apiUrl = import.meta.env.VITE_API_URL;
    const [loader, setLoader] = useState(false);
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedActivo, setSelectedActivo] = useState('');
    useEffect(() => {
        setLoader(true); // activar loader
        fetch(`${apiUrl}/api/Restaurantes`, {
  headers: {
    Accept: "application/json",
    "ngrok-skip-browser-warning": "true",
  },
})

            .then((res) => res.json())
            .then((data) => {
                setProducts(data);
               console.log(data);
                setLoader(false); // desactivar loader
            })
            .catch((err) => {
                console.error(err);
                setLoader(false); // desactivar loader en error
            });
    }, []);
    
        useEffect(() => {
        const result = products.filter((p) => {
        const matchSearch =
            p.ciudad.toLowerCase().includes(search.toLowerCase())

        const matchCategory =
            !selectedCategory || p.ciudad === selectedCategory;

        const matchActivo =
            !selectedActivo || p.activo.toString() === 'true';

        return matchSearch && matchCategory && matchActivo;
        });

        setFilteredProducts(result);
    }, [search, selectedCategory, selectedActivo, products]);


    return (
        <>
            {/* Navbar */}

            {/* Loader */}
            {loader && (
               <Load />
            )}

            <div className="navbar">
                <div className="navbar_logo">
                    <a href="#"><img src={logo} alt="logo" /></a>
                </div>
                <div className="options-navbar" id="nav-links">
                    <a  onClick={() => setSelectedCategory()}> Todos </a>
                     {[...new Set(products.map(p => p.ciudad).filter(Boolean))].map((cat, i) => (
                  
                  <a
                    key={i}
                    href="#"
                    onClick={() => setSelectedCategory(cat)}
                
                    >
                    {cat}
                    </a>
                ))}
                </div>
            </div>

            <div className="div-products">
                <ProductList products={filteredProducts} />
            </div>






        </>
    );
}

export default Compra;
