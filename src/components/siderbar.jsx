import { useState, useEffect } from "react";
import "../css/sidebar.css";
import logo from "../assets/react.svg";

function Siderbar({ sidebarHidden }) {


  const [activeIndex, setActiveIndex] = useState(0);

  const menuItems = [
    { name: "Home", href: "/admin/home", icon: "bxs-home" },
    { name: "Mis productos", href: "/admin/product", icon: "bx-store" },
    { name: "Usuarios", href: "/admin/user", icon: "bxs-group" },
	
  ];

  useEffect(() => {


    // Restaurar menú activo
    const savedIndex = localStorage.getItem("activeMenuIndex");
    if (savedIndex !== null) setActiveIndex(parseInt(savedIndex));
  }, []);

  const handleMenuClick = (index) => {
    setActiveIndex(index);
    localStorage.setItem("activeMenuIndex", index);
  };

  const handleLogout = (e) => {
    e.preventDefault();
    document.getElementById("logout-form").submit();
  };
  

  return (
    <section id="sidebar" className={sidebarHidden ? "hide" : ""}>
      <a href="#" className="brand">
        <img src={logo} alt="Logo" />
        <span className="text">Administrador</span>
      </a>

      <ul className="side-menu top">
        {menuItems.map((item, index) => (
          <li key={index} className={activeIndex === index ? "active" : ""}>
            <a href={item.href} onClick={() => handleMenuClick(index)}>
              <i className={`bx ${item.icon}`}></i>
              <span className="text">{item.name}</span>
            </a>
          </li>
        ))}
      </ul>

      <ul className="side-menu">
        <li>
          <a href="#" className="logout" onClick={handleLogout}>
            <i className='bx bxs-log-out-circle'></i>
            <span className="text">Logout</span>
          </a>
          <form
            id="logout-form"
            action="/admin/logout"
            method="POST"
            style={{ display: "none" }}
          ></form>
        </li>
      </ul>
 
    </section>
  );
}

export default Siderbar;
