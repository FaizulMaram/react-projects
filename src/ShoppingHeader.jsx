import React from 'react';
import { NavLink } from "react-router-dom";
const ShoppingHeader = () => {
  return (
    <div className="shopping-header">
      <h1>Shopping App</h1>
      <nav>
        <ul>
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/cart">Cart</NavLink></li>
        </ul>
      </nav>
    </div>
  );
}

export default ShoppingHeader;
