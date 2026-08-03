import React from "react";
import { NavLink } from "react-router-dom";

// NavLink is like Link, but it also tells us if that route is the active one
const linkStyle = ({ isActive }) => ({
  marginRight: "10px",
  fontWeight: isActive ? "bold" : "normal",
  color: isActive ? "tomato" : "inherit",
});

const Navbar = () => {
  return (
    <nav>
      <NavLink to="/" style={linkStyle}>
        Home
      </NavLink>
      <NavLink to="/about" style={linkStyle}>
        About
      </NavLink>
      <NavLink to="/students" style={linkStyle}>
        Students
      </NavLink>
      <NavLink to="/contact" style={linkStyle}>
        Contact
      </NavLink>
    </nav>
  );
};

export default Navbar;
