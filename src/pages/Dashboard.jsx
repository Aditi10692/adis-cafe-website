import React from "react";
import { Link } from "react-router-dom";
import "../styles/Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">

      <h1>Welcome to Adi's Cafe </h1>

      <p>
        Fresh Coffee • Artisan Desserts • Cozy Atmosphere
      </p>

      <div className="dashboard-cards">

        <Link to="/menu" className="dashboard-card">
          Order Food & Drinks
        </Link>

        <Link to="/reserve" className="dashboard-card">
          Reserve a Table
        </Link>

      </div>

    </div>
  );
}

export default Dashboard;