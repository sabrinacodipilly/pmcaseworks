import React from 'react';
import { Link } from "react-router-dom";
import './Footer.css';

function Footer() {
  return (
    <>
      <span id="bottomline"></span>
      <div id="bottomcontainer">
        <img id="bottompmlogo" src="/images/transparentlogo.png" alt="P&M Caseworks Logo" />
        <div className="bottomsection">
          <h3 className="bottomheader"><Link to="/aboutus">About Us</Link></h3>
          <ul>
            <li><Link to ="/theprocess">The Process</Link></li>
            <li><Link to="/buildinggreen">Building Green/Smart Technology</Link></li>
          </ul>
        </div>
        <div className="bottomsection">
          <h3 className="bottomheader"><Link to ="/contactus">Contact Us</Link></h3>
          <ul>
            <li><Link to="/careers">Careers</Link></li>
            <li>Marketplace</li>
          </ul>
        </div>
        <div id="bottomcontactinfo">
          <p>adrian@pmcaseworks.com</p>
          <p>joe@pmcaseworks.com</p>
          <p>(505) 345-5626</p>
        </div>
        <img id="bottomawilogo" src="/images/AWILogo.png" alt="AWI Logo" />
      </div>
    </>
  );
}

export default Footer;