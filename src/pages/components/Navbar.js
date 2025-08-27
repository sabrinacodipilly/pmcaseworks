import React from 'react';
import { Link } from 'react-router-dom'; // Use Link for internal navigation
import './Navbar.css';

function Navbar() {
  return (
    <nav>
      <div>
        <Link to="/"> {/* Use Link for navigation */}
          <img id="navbarlogo" src="/images/transparentlogo.png" alt="P&M Caseworks Logo" />
        </Link>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/projects">Projects</Link></li>
          <li className="dropdown">
            <Link to="/aboutus">
              <span>About Us</span>
              <img className="downarrow" src="/images/downarrow.png" alt="Down Arrow" />
            </Link>
            <div className="dropdown-content">
              <Link to="/theprocess">The Process</Link>
              <Link to="/buildinggreen">Building Green/<br />Smart Technology</Link>
            </div>
          </li>
          <li>
            <Link to="/contactus">
              <span>Contact Us</span>
              <img className="downarrow" src="/images/downarrow.png" alt="Down Arrow" />
            </Link>
          </li>
        </ul>
        <div>
          <img id="phonepic" src="/images/phone.webp" alt="Phone Symbol" />
          <p id="navbarphonenum">(505) 345-5626</p>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;