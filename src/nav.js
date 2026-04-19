import React from "react";
import { NavLink } from "react-router-dom";
import './App.css';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light ">
      <NavLink className="navbar-brand" ml-4 to="/">
      <h1>
        Xun Chen
        </h1>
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

{/** 
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <NavLink className="nav-link" to="/about">
              About
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/research">
              Research
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/contact">
              Contact
            </NavLink>
          </li>
        </ul>
      </div>
      */}
    </nav>
  );
}

export default Navbar;