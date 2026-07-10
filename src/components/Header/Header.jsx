import React from "react";
import { Link } from "react-router-dom";
import "../../styles/header.css";

function Header() {
  return (
    <header className="header">
      <nav>
        <Link to="/">Login</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/about">About</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/reserve">Reserve</Link>
      </nav>
    </header>
  );
}

export default Header;