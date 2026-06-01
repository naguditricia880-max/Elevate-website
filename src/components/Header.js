import React from 'react';

export default function Header() {
  return (
    <header className="header">
      <nav className="navbar">
        <div className="logo">
          <h1>ELEVATE</h1>
        </div>
        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/products">Products</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/contact">Contact</a></li>
          <li><a href="/cart">Cart</a></li>
        </ul>
      </nav>
    </header>
  );
}
