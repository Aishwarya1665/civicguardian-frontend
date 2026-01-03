import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav style={styles.nav}>
            <div style={styles.logo}>CivicGuardian</div>
            <div style={styles.links}>
                <NavLink
                    to="/"
                    style={({ isActive }) => (isActive ? styles.activeLink : styles.link)}
                >
                    Home
                </NavLink>

                <NavLink
                    to="/report"
                    style={({ isActive }) => (isActive ? styles.activeLink : styles.link)}
                >
                    Report Issue
                </NavLink>

                <NavLink
                    to="/track"
                    style={({ isActive }) => (isActive ? styles.activeLink : styles.link)}
                >
                    Track Status
                </NavLink>



                {/* ✅ Added Citizen Dashboard link */}
                <NavLink
                    to="/citizen-dashboard"
                    style={({ isActive }) => (isActive ? styles.activeLink : styles.link)}
                >
                    Citizen Dashboard
                </NavLink>

                <NavLink
                    to="/feedback"
                    style={({ isActive }) => (isActive ? styles.activeLink : styles.link)}
                >
                    Feedback Wall
                </NavLink>

                <NavLink
                    to="/login"
                    style={({ isActive }) => (isActive ? styles.activeLink : styles.link)}
                >
                    Login
                </NavLink>

                <NavLink
                    to="/signup"
                    style={({ isActive }) => (isActive ? styles.activeLink : styles.link)}
                >
                    Signup
                </NavLink>
            </div>
        </nav>
    );
}

const styles = {
    nav: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 50px",
        backgroundColor: "#2563eb",
        color: "white",
        position: "sticky",
        top: 0,
        zIndex: 100,
    },
    logo: {
        fontSize: "24px",
        fontWeight: "bold",
    },
    links: {
        display: "flex",
        gap: "20px",
    },
    link: {
        color: "white",
        textDecoration: "none",
        fontSize: "16px",
        transition: "color 0.2s",
    },
    activeLink: {
        color: "#ffdd00",
        fontWeight: "bold",
        textDecoration: "underline",
    },
};

export default Navbar;
