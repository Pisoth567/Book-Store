import React from "react";
import { Search } from "react-bootstrap-icons";
import { House } from "react-bootstrap-icons";
import { Telephone } from "react-bootstrap-icons";
import { List } from "react-bootstrap-icons";
const Navbar = (props) => {
  const { logo, nameStore } = props;

  const displayMenu = () => {
    return 
    
  }
  
  return (
    <nav className="navigetion-bar container border-bottom  border-black d-flex justify-content-between align-items-center">
      {/* logo */}
      <div className="logo">
        <img src={logo} alt="logo" />
        <h2> {nameStore}</h2>
      </div>

      <div className="searching border border-1 rounded-3 border-dark margin-left-150">
        <input type="text" placeholder="Search here..."/>
        <Search className="search" />
      </div>

      <ul className="menu d-flex" id="menu">
        <button type="btn" className="list" onClick={displayMenu}>
          <List />
        </button>
        <li>
          <House className="fs-5 fw-bold house"/>
          <a href="#" className="text-black text-decoration-none  font-monospace fw-medium link-style">Home</a>
        </li>
        <li>
          <a href="#" className="text-black text-decoration-none  font-monospace fw-medium link-style">Services</a>
        </li>
        <li>
          <a href="#" className="text-black text-decoration-none  font-monospace fw-medium link-style">About</a>
        </li>
        <li>
          <Telephone className="fs-5 fw-bold telephone"/>
          <a href="#" className="text-black text-decoration-none  font-monospace fw-medium link-style">Contant Us</a>
        </li>
      </ul>

    </nav>
  );
};

export default Navbar;
