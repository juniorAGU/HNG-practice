import React from 'react'
import Oval from '../assets/images/Oval.svg'
import logo from "../assets/images/Combined-Shape.svg"

function Sidebar() {
    return (
    <aside className="sidebar">

      {/* Logo area at the top */}
        <div className="sidebar__logo">
            <div className="sidebar__logo-inner">
            <span className="sidebar__logo-icon">
                <img src={logo} alt="" />
            </span>
            </div>
            {/* curved bottom cutout effect */}
            <div className="sidebar__logo-curve" />
        </div>

        {/* Bottom actions */}
        <div className="sidebar__bottom">
            {/* Theme toggle */}
            <button className="sidebar__icon-btn" aria-label="Toggle theme">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                d="M19 10.79A9 9 0 0 1 10.21 1a7 7 0 1 0 8.79 9.79z"
                fill="#858BB2"
                />
            </svg>
            </button>

            {/* Divider */}
            <div className="sidebar__divider" />

            {/* Avatar */}
            <button className="sidebar__avatar-btn" aria-label="User profile">
            <img
                src={Oval}
                alt="User avatar"
                className="sidebar__avatar"
            />
            </button>
        </div>

        </aside>
    );
}

export default Sidebar