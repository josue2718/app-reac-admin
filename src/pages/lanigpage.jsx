import { useEffect } from 'react';
import '../css/laning.css';
import logo from "../../public/img/Logo.svg";
import logo2 from "../../public/img/cafe1.png";
import Slider from '../components/slider';
import barista from "../../public/img/barista.png";
import local from "../../public/img/local.jpg";

function Lanigpage() {

  useEffect(() => {
  document.title = "Página de Productos"; // 👈 título de la pestaña
}, []);

    useEffect(() => {
    const items = document.querySelectorAll('.scroll-animation');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show'); // entra
          } else {
            entry.target.classList.remove('show'); // sale al salir del viewport
          }
        });
      },
      { threshold: 0.1 }
    );

    items.forEach(item => observer.observe(item));

    return () => {
      items.forEach(item => observer.unobserve(item));
    };
  }, []);

  return (
    <>
      {/* Navbar */}
      <div className="navbar">
        <div className="navbar_logo">
          <a href="#"><img src={logo} alt="logo"/></a>
        </div>
        <div className="options-navbar" id="nav-links">
          <a href="#info">HOME</a>
          <a href="#esp">ESPECIALIDADES</a>
          <a href="#INFO">INFO</a>
          <a href="#contact">CONTACT US</a>
          <a href="/shop" className="btn-login">PRODUCTOS</a>
          <a href="/admin" className="btn-login">LOGIN</a>
          
        </div>
      </div>

      {/* Primera sección */}
      <div className='first-header scroll-animation' id="info">
        <div className="header__image">
          <img src={logo} alt="header" />
        </div>
        <div className="header__content">
          <h2>NUESTRO CONTACTO</h2>
          <h1>El sabor que despierta tus sentidos</h1>
          <p>
            Disfruta de una experiencia única con nuestro café de especialidad,
            cuidadosamente seleccionado y preparado para ti. Acompáñalo con
            postres artesanales y vive momentos inolvidables en un ambiente acogedor.
          </p>
          <div className="header__btn">
            <a href="/admin"><button>EMPIEZA</button></a>
          </div>
        </div>
      </div>

      {/* Slider */}
      <div className='scroll-animation'>
        <Slider/>
      </div>
      

      {/* Segunda sección */}
      <div className='second-header scroll-animation'>
        <div className="second-header__image">
          <img src={logo2} alt="header" />
        </div>
        <div className="second-header__content">
          <h1>El Rincón</h1>
          <p>
            Te invitamos a disfrutar de una experiencia única en nuestra cafetería.
            Saborea nuestros cafés de especialidad, acompáñalos con postres artesanales
            y comparte momentos inolvidables en un ambiente acogedor y lleno de aroma fresco.
          </p>
        </div>
      </div>

      {/* Sección del equipo */}
      <div className='tree-header scroll-animation' id='INFO'>
        <div className="tree-header__content">
          <h1>El Rincón</h1>
          <p>
            Más que una cafetería, somos una familia.  
            Nuestro equipo de baristas y empleados trabaja cada día con pasión 
            para ofrecerte cafés de especialidad preparados con dedicación, 
            postres artesanales recién hechos y un servicio que te hará sentir como en casa.  
            Ven y conoce el esfuerzo y la sonrisa detrás de cada taza.
          </p>
        </div>
        <div className="tree-header__image">
          <img src={barista} alt="header" />
        </div>
      </div>

      {/* Contacto */}
      <div className='second-header scroll-animation' id='contact'>
        <div className="second-header__image">
          <img src={local} alt="header" />
        </div>
        <div className="second-header__content">
          <h2>NUESTRO CONTACTO</h2>
          <h1>98751886</h1>
          <p>
            Ven y descubre el rincón perfecto para disfrutar de un café excepcional,
            deliciosos postres y un ambiente acogedor. ¡Te esperamos con los brazos abiertos!
            <br />
            Nos encontramos en Av. Siempre Viva 123, Ciudad Cafetal.
          </p>
          <div className="header__btn">
            <button>VISITANOS</button>
          </div>
        </div>
      </div>

      {/* CSS para animaciones */}
     
     
    </>
  );
}

export default Lanigpage;
