import { useState, useEffect } from 'react';
import NAVbar from '../../components/nav.jsx';
import Siderbar from '../../components/siderbar.jsx';
import ProductList from '../../components/cards.jsx';
import '../../css/style.css';


function Home() {
    const [sidebarHidden, setSidebarHidden] = useState(false);
    const [loader, setLoader] = useState(false);
    const [products, setProducts] = useState([]);

    // Restaurar estado sidebar
    useEffect(() => {
        const savedSidebar = localStorage.getItem("sidebarHidden") === "true";
        setSidebarHidden(savedSidebar);
    }, []);
    useEffect(() => {
    document.title = "Página de Productos"; // título de la pestaña
    }, []);

    // Guardar estado sidebar
    useEffect(() => {
        localStorage.setItem("sidebarHidden", sidebarHidden);
    }, [sidebarHidden]);

    // Fetch productos con loader
    useEffect(() => {
        setLoader(true); // activar loader
        fetch("../../app.json")
            .then((res) => res.json())
            .then((data) => {
                setProducts(data);
                setLoader(false); // desactivar loader
            })
            .catch((err) => {
                console.error(err);
                setLoader(false); // desactivar loader en error
            });
    }, []);

    return (
        <>
            <div id="toast" className="toast"></div>

            <div id="confirmModal" className="modal">
                <div className="modal-content">
                    <p id="confirmMessage"></p>
                    <div className="modal-buttons">
                        <button id="confirmYes" className="btn active">Sí</button>
                        <button id="confirmNo" className="btn inactive">No</button>
                    </div>
                </div>
            </div>

            <Siderbar sidebarHidden={sidebarHidden} setSidebarHidden={setSidebarHidden} />

            {/* Loader */}
            {loader && (
                <div className="modal-loader" id="loader">
                    <span className="loader"></span>
                </div>
            )}

            <section id="content">
                <NAVbar sidebarHidden={sidebarHidden} setSidebarHidden={setSidebarHidden} />
                
                <main>
                    <div className="head-title">
                        <div className="left">
                            <h1>Home</h1>
                            <ul className="breadcrumb">
                                <li><a href="#">Home</a></li>
                                <li><i className='bx bx-chevron-right'></i></li>
                                <li><a className="active" href="#">Home</a></li>
                            </ul>
                        </div>
                         <div className="left">
                            <h1>Envios</h1>
                        </div>
                    </div>
                        <ul className="box-info">
                            <li>
                                <i className='bx bx-dish'></i>
                                <span className="text"><p>Productos</p></span>
                             
                            </li>
                            <li>
                                <i className='bx bx-dish'></i>
                                <span className="text"><p>Productos</p></span>
                             
                            </li>
                            <li>
                                <i className='bx bx-dish'></i>
                                <span className="text"><p>Productos</p></span>
                               
                            </li>
                            
                        </ul>
                          
                        <div className="div-products">
                          
                        </div>
                        <div className="div-principal">
                          
                        </div>
                </main>
            </section>
        </>
    );
}

export default Home;
