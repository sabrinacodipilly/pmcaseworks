import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // Use Link for internal navigation
import './Navbar.css';
import AboutUsDropdown from './AboutUsDropdown';
import ContactUsDropdown from './ContactUsDropdown';

function Navbar() {
  // 1. Initialize state to track if the sidebar is open
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // 2. Toggle function for the hamburger icon
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // 3. Function to close the menu (useful after a link is clicked)
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const [aboutOpen, setAboutOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <nav>
      <div>
        <Link to="/"> {/* Use Link for navigation */}
          <img id="navbarlogo" src="/images/transparentlogo.png" alt="P&M Caseworks Logo" />
        </Link>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/projects">Projects</Link></li>
          <li 
            className="dropdown-wrapper"
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <Link to="/aboutus">
              <span>About Us</span>
              <img className="downarrow" src="/images/downarrow.png" alt="Down Arrow" />
            </Link>
            {aboutOpen && <AboutUsDropdown />}
          </li>
          <li
            className="dropdown-wrapper"
            onMouseEnter={() => setContactOpen(true)}
            onMouseLeave={() => setContactOpen(false)}
          >
            <Link to="/contactus">
              <span>Contact Us</span>
              <img className="downarrow" src="/images/downarrow.png" alt="Down Arrow" />
            </Link>
            {contactOpen && <ContactUsDropdown />}
          </li>
        </ul>
        <div>
          <img id="phonepic" src="/images/phone.webp" alt="Phone Symbol" />
          <p id="navbarphonenum">(505) 345-5626</p>
        </div>
        <div>
          <button id="threebarnav" onClick={toggleMenu} aria-expanded={isMenuOpen} aria-controls="mobile-sidebar">☰</button>
        </div>

        {/* MOBILE SIDEBAR (Rendered based on state) */}
        <div id="mobile-sidebar" className={isMenuOpen ? 'open' : 'closed'}>
          <button id="close-sidebar" onClick={closeMenu} aria-label="Close Menu">&times;</button>
          <ul id="mobile-links">
            <li><Link to="/" onClick={closeMenu}>Home</Link></li>
            <li><Link to="/projects" onClick={closeMenu}>Projects</Link></li>
            
            {/* Combine About Us links into separate entries on the sidebar */}
            <li><Link to="/aboutus" onClick={closeMenu}>
              <span>About Us</span>
              <img className="downarrow" src="/images/downarrow.png" alt="Down Arrow" />
            </Link></li>
            <li><Link to="/theprocess" onClick={closeMenu}>The Process</Link></li>
            <li><Link to="/buildinggreen" onClick={closeMenu}>Building Green / Smart Technology</Link></li>
            
            <li><Link to="/contactus" onClick={closeMenu}>
              <span>Contact Us</span>
              <img className="downarrow" src="/images/downarrow.png" alt="Down Arrow" />
            </Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;