import React from "react";
import { Link } from "react-router-dom";
import './Dropdown.css';

const AboutUsDropdown = () => {
    return (
        <div className = "dropdown-menu">
            <ul>
                <li><Link to="/careers">Careers</Link></li>
                <li><Link to="/careers">Marketplace</Link></li>
            </ul>
        </div>
    );
};

export default AboutUsDropdown;