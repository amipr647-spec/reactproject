import React from 'react';
import './Navbar.css';
import { NavLink } from "react-router-dom";
import image from '../images/logo12.jpg';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-dark fixed-top">
      <div className="container-fluid">

        {/* Logo + Brand */}
        <NavLink to="/" className="navbar-brand d-flex align-items-center">
          <img
            src={image}
            alt="Logo"
            className="rounded-circle me-2"
            style={{ width: '50px', height: '50px' }}
          />
          <span className="text-success fw-bold">FOODIES</span>
        </NavLink>

        {/* Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarnav"
          aria-controls="navbarnav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse justify-content-end" id="navbarnav">
          <ul className="navbar-nav">

            <li className="nav-item">
              <NavLink to="/" className="nav-link">
                HOME
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/about" className="nav-link">
                ABOUT
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/menu" className="nav-link">
                MENU
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/gallery" className="nav-link">
                GALLERY
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/contact" className="nav-link">
                CONTACT
              </NavLink>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}
