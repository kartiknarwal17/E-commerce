import React from 'react';

export default function NavBar() {
  return (
    <nav className="navbar">
      <ul style={{ listStyle: 'none', display: 'flex', gap: '1rem' }}>
        <li><a href="/">Home</a></li>
        <li><a href="/cart">Cart</a></li>
        <li><input type="search" placeholder="Search..." /></li>
        <li><a href="/about">About Us</a></li>
        <li><a href="/signin">Sign In</a> / <a href="/signout">Sign Out</a></li>
      </ul>
    </nav>
  );
}
