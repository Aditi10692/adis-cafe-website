import React from "react";
import { Link } from "react-router-dom";

import heroBanner from "../assets/images/hero-banner.png";
import "../styles/home.css";

function Home() {
  return (
    <div className="hero-container">

      <img
        src={heroBanner}
        alt="Adi's Cafe"
        className="hero-banner"
      />

      <div className="hero-nav">
  <Link to="/login">Login</Link>
  <Link to="/about">About</Link>
  <Link to="/gallery">Gallery</Link>
</div>

    </div>
  );
}

export default Home;