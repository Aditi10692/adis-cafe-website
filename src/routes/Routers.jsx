import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Menu from "../pages/Menu";
import About from "../pages/About";
import Gallery from "../pages/Gallery";
import Reserve from "../pages/Reserve";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";

function Routers() {
  return (
    <Routes>

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/menu"
        element={<Menu />}
      />

      <Route
        path="/about"
        element={<About />}
      />

      <Route
        path="/gallery"
        element={<Gallery />}
      />

      <Route
        path="/reserve"
        element={<Reserve />}
      />

    </Routes>
  );
}

export default Routers;