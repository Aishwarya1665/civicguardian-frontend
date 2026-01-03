import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaFileAlt, FaSearch, FaUsers } from "react-icons/fa";
import heroImage from "../assets/image.png";
import "./Home.css";

function Home() {
    const navigate = useNavigate();
    const [announcements, setAnnouncements] = useState([]);

    useEffect(() => {
        // Dummy local announcements — later can connect to backend
        const dummyAnnouncements = [
            {
                id: 1,
                title: "Water Supply Maintenance",
                date: "2025-10-31",
                category: "Utility",
                description: "Water supply will be interrupted from 9 AM to 2 PM due to maintenance work.",
            },
            {
                id: 2,
                title: "Free Health Camp",
                date: "2025-11-02",
                category: "Health",
                description: "A free medical check-up camp will be held at the community center this Sunday.",
            },
            {
                id: 3,
                title: "Garbage Collection Delay",
                date: "2025-11-04",
                category: "Sanitation",
                description: "Due to heavy rainfall, garbage collection will be delayed by one day.",
            },
        ];
        setAnnouncements(dummyAnnouncements);
    }, []);

    return (
        <div>
            {/* Hero Section */}
            <div
                className="home-container"
                style={{ backgroundImage: `url(${heroImage})` }}
            >
                <div className="home-content">
                    <h1>CivicGuardian – Your City, Your Voice</h1>
                    <p>
                        Easily report civic issues and track them in real-time. Empower yourself and your community to make the city smarter and cleaner.
                    </p>
                    <button onClick={() => navigate("/report")}>Get Started</button>
                </div>
            </div>

            {/* Feature Sections */}
            <div className="features-container">
                <div className="feature-card">
                    <FaFileAlt size={50} color="#2563eb" style={{ marginBottom: "15px" }} />
                    <h2>Report Issues</h2>
                    <p>
                        Quickly submit reports for civic issues like potholes, streetlights, garbage, and more. Your feedback reaches the authorities immediately.
                    </p>
                </div>
                <div className="feature-card">
                    <FaSearch size={50} color="#2563eb" style={{ marginBottom: "15px" }} />
                    <h2>Track Status</h2>
                    <p>
                        Keep track of all your submitted reports in real-time. Get notified when the status changes and stay informed.
                    </p>
                </div>
                <div className="feature-card">
                    <FaUsers size={50} color="#2563eb" style={{ marginBottom: "15px" }} />
                    <h2>Why CivicGuardian?</h2>
                    <p>
                        CivicGuardian empowers citizens to actively participate in improving their city.
                        Together, we can make our communities smarter, cleaner, and safer.
                    </p>
                </div>
            </div>

            {/* 📰 Local Announcements Section */}
            <div className="announcements-section">
                <h2>📰 Local Announcements</h2>
                <div className="announcements-container">
                    {announcements.map((a) => (
                        <div key={a.id} className="announcement-card">
                            <div className="announcement-header">
                                <h3>{a.title}</h3>
                                <span className="announcement-date">
                                    {new Date(a.date).toLocaleDateString()}
                                </span>
                            </div>
                            <p className="announcement-category">{a.category}</p>
                            <p>{a.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Home;
