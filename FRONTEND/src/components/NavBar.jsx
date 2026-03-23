import React from "react";
import logo from "../assets/logo.png";

function Navbar() {
  return (
    <nav className="navbar">
      <img src={logo} alt="logo" className="logo"/>
    </nav>
  );
}

export default Navbar;