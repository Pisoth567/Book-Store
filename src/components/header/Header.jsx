import React from "react";
import Navbar from "./Navbar";
import "./headerStyle.css"

import logo from "../../assets/logo/homebook.jpg"

const Header = () => {
  return (
    <header className="container-fluid justify-content-center py-2 align-items-center">
      <Navbar logo={logo} nameStore="Book Store"/>
    </header>
  );  
};

export default Header;
