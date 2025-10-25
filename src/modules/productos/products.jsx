import { useState, useEffect } from 'react';
import NAVbar from '../../components/nav.jsx';
import Siderbar from '../../components/siderbar.jsx';
import ProductList from '../../components/cards.jsx';
import '../../css/list.css';
import Slider from '../../components/slider.jsx';
import Listproduct from '../../components/productslist.jsx'
import Create  from '../../components/createproduct.jsx';
function product() {
    const [sidebarHidden, setSidebarHidden] = useState(false);
    const [loader, setLoader] = useState(false);
    const [products, setProducts] = useState([]);
      const [modalVisible, setModalVisible] = useState(false); // controla modal Creat
  const openCreateModal = () => setModalVisible(true);
  const closeCreateModal = () => setModalVisible(false);
    useEffect(() => {
        document.title = "Productos | Admin"; //  título de la pestaña
    }, []);
    // Restaurar estado sidebar
    useEffect(() => {
        const savedSidebar = localStorage.getItem("sidebarHidden") === "true";
        setSidebarHidden(savedSidebar);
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
                            <h1>Mis productos</h1>
                            <ul className="breadcrumb">
                                <li><a href="#">Home</a></li>
                                <li><i className='bx bx-chevron-right'></i></li>
                                <li><a className="active" href="#">Productos</a></li>
                            </ul>
                        </div>
                          <a href="#" class="create" id="abrirModal"  onClick={openCreateModal}>
                                <i class='bx  bx-plus'></i>
                                <span class="text">Crear Producto</span>
                                
                            </a>
                    </div>


                    <div className="div-products-list">
                        <Listproduct></Listproduct>
                    </div>
                    <div className="div-principal">
                        {modalVisible && <Create onClose={closeCreateModal} />}
                    </div>
                </main>
            </section>
        </>
    );
}

export default product;
