import React from 'react';
import { NavLink } from 'react-router-dom';
import './LeftSidebar.css';

const LeftSidebar = () => {
    return (
        <div className="sidebar">
            <h2>MyApp</h2>
            <nav>
                <NavLink to="/dashboard" end>🏠 Home</NavLink>
                <NavLink to="/dashboard/analytics">📈 Analytics</NavLink>
                <NavLink to="/dashboard/settings">⚙️ Settings</NavLink>
            </nav>
        </div>
    );
};

export default LeftSidebar;



