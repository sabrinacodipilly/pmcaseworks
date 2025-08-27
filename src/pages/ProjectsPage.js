import React from 'react';
import './ProjectsPage.css';

import TopBar from './components/TopBar';

function ProjectsPage() {
  return (
    <div>
        <TopBar 
        headerText="Our Projects"
      />

        <p id="desc">
            P&M Cabinets has been in Albuquerque since 1969. Our 10,000 square foot facility serves as the design and custom build center for all aspects of cabinetry. While some cabinet makers outsource the doors and just make the boxes the doors hang on, we design and custom build everything locally. <br />
            <br />
            We are AWI-certified (Architectural Woodwork Institute) which means the standards we follow are the highest in the industry, as specified by architects. This is a much higher standard than the KCMA certification that are universally used by other kitchen cabinet makers.  The only exceptions on custom are apartments, we buy those cabs and install them when there are so many to do in a short time. <br /> 
            <br />
            Custom front doors, display cases for museums and retail, anything and everything that’s made of wood products. If it's a cabinet we can make it. From the ultra high-end Italian style to woodwork with carved accents and more.  P&M Caseworks also does specialty projects like the live-edge wood tops seen in the Boy Scout Ranch photo gallery. <br />
            <br />
            Please review our gallery and when you're ready give us a call and we'll come to your facility and discuss your specific project and provide you a free consultation.
        </p>
    </div>
  );
}

export default ProjectsPage;