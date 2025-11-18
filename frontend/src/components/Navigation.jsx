import React, { useEffect, useState } from "react";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { NavLink } from "react-router-dom";

const Navigation = () => {
  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 992); // 992px = breakpoint lg

  useEffect(() => {
    const handleResize = () => setIsLargeScreen(window.innerWidth >= 992);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav className="navbar navbar-dark navbar-expand-lg bg-dark">
      <div className={isLargeScreen ? "container" : "container-fluid"}>
        <NavLink className="navbar-brand" to={"/"}>
          NotesApp
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink end className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              } aria-current="page" to={"/"}>
                Notes
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              } aria-current="page" to={"/create"}>
                Create Note
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              } aria-current="page" to={"/user"}>
                Create User
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
