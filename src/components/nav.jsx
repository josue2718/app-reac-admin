import "../css/nvbar.css";
import "../css/sidebar.css";
import { useState, useEffect } from "react";

function NAVbar({ sidebarHidden, setSidebarHidden }) {
  const toggleSidebar = () => setSidebarHidden(!sidebarHidden);
  return (
    <>
      <nav className={sidebarHidden ? "sidebar-hidden" : ""}>
        <i className="bx bx-menu" onClick={toggleSidebar}></i>

        <a href="#" className="nav-link" >
          Categories
        </a>

        <input type="checkbox" id="switch-mode" hidden />
        <label htmlFor="switch-mode" className="switch-mode"></label>

        <div>
          <i className="bx bxs-user"></i>
          <p></p>
        </div>
        <div>
          <i className="bx bxs-business"></i>
        </div>

        <div>
          <i className="bx bxs-time"></i>
          <p id="datetime" style={{ color: "white", fontSize: "14px" }}></p>
        </div>
        <div>
          <button id="fullscreen-btn">
            <i className="bx bx-fullscreen"></i>
          </button>
        </div>
      </nav>
    </>
  );
}

export default NAVbar;
