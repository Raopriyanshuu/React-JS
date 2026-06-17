import React from 'react'
const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <h2>Hirely</h2>
      </div>

      <ul className="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="/">Find Jobs</a></li>
        <li><a href="/">Companies</a></li>
        <li><a href="/">About</a></li>
      </ul>

      <div className="nav-btns">
        <button className="login-btn">Login</button>
        <button className="signup-btn">Sign Up</button>
      </div>
    </nav>
  )
}

export default Navbar;




