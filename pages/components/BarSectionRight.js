import React from 'react';
import { Link } from 'react-router-dom'; // Use Link for internal navigation
import './BarSectionRight.css';

function BarSectionRight(props) {
    return (
        <div>
            <div id="projectssection">
                <img className="rectangleheader" src="/images/rectangleheader.png" alt="Geometric header" />

                {/* Use the headerText prop here */}
                <img id="projectsphoto" src="/images/download.jpeg" alt="Project Example" />
                <h2 id="projectheader" className="headers">{props.headerText}</h2>
            </div>

            {/* Use the descriptionText prop here */}
             <p id="projectdesc">{props.descriptionText}</p>
            <Link to="/projects">
                <button className="buttons" id="projectsbutton">{props.buttonText}</button>
            </Link>

        </div>
    );
}
export default BarSectionRight;