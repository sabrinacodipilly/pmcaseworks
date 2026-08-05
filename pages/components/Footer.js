import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <>
      <span id="bottomline"></span>
      <div id="bottomcontainer">
        <img id="bottompmlogo" src="/images/transparentlogo.png" alt="P&M Caseworks Logo" />
        <div className="bottomsection">
          <h3 className="bottomheader">About Us</h3>
          <ul>
            <li>The Process</li>
            <li>Building Green/Smart Technology</li>
          </ul>
        </div>
        <div className="bottomsection">
          <h3 className="bottomheader">Contact Us</h3>
          <ul>
            <li>Contact</li>
            <li>Careers</li>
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