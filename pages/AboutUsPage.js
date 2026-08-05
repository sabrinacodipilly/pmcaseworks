import React from 'react';
import './AboutUsPage.css';
import { Link } from 'react-router-dom';

import BarSectionLeft from './components/BarSectionLeft';
import TopBar from './components/TopBar';

function AboutUsPage() {
  return (
    <div>
      <TopBar 
        headerText="About Us"
      />

      <div id='aboutUsDesc'>
        <img id='descPic' src='/images/livingroom.jpg' alt='Picture of a living room'></img>
        <p id='firstP'>P&M Cabinets has been in Albuquerque since 1969. Our 10,000 square foot facility serves as the design and custom build center for all aspects of cabinetry. While some cabinet makers outsource the doors and just make the boxes the doors hang on, we design and custom build everything locally.</p>
      </div>
      <p id="para">
        Custom front doors, display cases for museums and retail, anything and everything that's made of wood products. If it's a cabinet we can make it. From the ultra high-end Italian style to woodwork with carved accents and more.<br />
        <br />
        We also do home remodeling and room additions. So if you're looking for a kitchen remodel with floor plan changes, P&M Caseworks can do it all from start to finish.
      </p>

      <div id="twoButtons">
        <div>
        <Link to="/theprocess">
          <button className="learnMore"></button>
        </Link>
          <h2 className="buttonHeader">Want to learn about the process?</h2>
          <p className="clickMe">Click to learn more →</p>
        </div>
        <div>
          <Link to="/buildinggreen">
            <button className="learnMore"></button>
          </Link>
          <h2 className="buttonHeader">Learn how we build green and <br /> utilize smart technology</h2>
          <p className="clickMe">Click to learn more →</p>
        </div>
      </div>

      <BarSectionLeft 
        headerText="Career Opportunities"
        descriptionText="blurb"
        buttonText="View Open Positions"
      />
    </div>
  );
}

export default AboutUsPage;