// src/components/Navbar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav>
      <NavLink to="/" style={{ marginRight: 20 }}>
        Home
      </NavLink>
      <NavLink to="/books" style={{ marginRight: 20 }}>
        Browse Books
      </NavLink>
      <NavLink to="/add">
        Add Book
      </NavLink>
    </nav>
  );
};

export default Navbar;
