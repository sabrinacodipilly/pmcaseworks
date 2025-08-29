import React from 'react';
import { Link } from 'react-router-dom'; // Use Link for internal navigation
import './TopBar.css';

function TopBar(props) {
    return (
        <h2 id="topline">{props.headerText}</h2>
    );
}
export default TopBar;