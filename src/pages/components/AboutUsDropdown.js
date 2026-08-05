import React from "react";
import { Link } from "react-router-dom";
import './Dropdown.css';

const AboutUsDropdown = () => {
    return (
        <div className = "dropdown-menu">
            <ul>
                <li><Link to="/theprocess">The Process</Link></li>
                <li><Link to="/buildinggreen">Building Green/<br />Smart Technology</Link></li>
            </ul>
        </div>
    );
};

export default AboutUsDropdown;