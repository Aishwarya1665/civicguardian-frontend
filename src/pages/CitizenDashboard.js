import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Bar, Pie } from "react-chartjs-2";
import {
    Chart as ChartJS,
    BarElement,
    ArcElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(BarElement, ArcElement, CategoryScale, LinearScale, Tooltip, Legend);

function CitizenDashboard() {
    const navigate = useNavigate();
    const [complaints, setComplaints] = useState([]);
    const [filter, setFilter] = useState("All");
    const [search, setSearch] = useState("");

    useEffect(() => {
        // Dummy complaint data (replace with API data later if needed)
        const dummyData = [
            { id: 1, title: "Pothole in street", category: "Infrastructure", status: "Pending" },
            { id: 2, title: "Broken streetlight", category: "Infrastructure", status: "In Progress" },
            { id: 3, title: "Garbage not collected", category: "Sanitation", status: "Resolved" },
            { id: 4, title: "Water leakage", category: "Water Supply", status: "Pending" },
            { id: 5, title: "Mosquito problem", category: "Health", status: "Resolved" },
            { id: 6, title: "Drainage overflow", category: "Sanitation", status: "Pending" },
            { id: 7, title: "Illegal dumping", category: "Environment", status: "In Progress" },
            { id: 8, title: "Street name board missing", category: "Infrastructure", status: "Pending" },
            { id: 9, title: "No water supply", category: "Water Supply", status: "Resolved" },
            { id: 10, title: "Noise pollution at night", category: "Health", status: "Pending" },
        ];
        setComplaints(dummyData);
    }, []);

    // === Delete Complaint (frontend only)
    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this complaint?")) {
            setComplaints((prev) => prev.filter((c) => c.id !== id));
        }
    };

    // === Filters & Search
    const filteredComplaints = complaints.filter((c) => {
        const matchesFilter = filter === "All" || c.status === filter;
        const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    // === Analytics data for charts
    const statusCounts = complaints.reduce((acc, c) => {
        acc[c.status] = (acc[c.status] || 0) + 1;
        return acc;
    }, {});

    const categoryCounts = complaints.reduce((acc, c) => {
        acc[c.category] = (acc[c.category] || 0) + 1;
        return acc;
    }, {});

    const barData = {
        labels: Object.keys(statusCounts),
        datasets: [
            {
                label: "Complaints by Status",
                data: Object.values(statusCounts),
                backgroundColor: "#2563eb",
            },
        ],
    };

    const pieData = {
        labels: Object.keys(categoryCounts),
        datasets: [
            {
                label: "Complaints by Category",
                data: Object.values(categoryCounts),
                backgroundColor: ["#2563eb", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"],
            },
        ],
    };

    return (
        <div style={containerStyle}>
            <h1 style={{ textAlign: "center", marginBottom: "20px", color: "#2563eb" }}>
                Citizen Dashboard
            </h1>

            {/* === Charts Section === */}
            <div style={chartContainerStyle}>
                <div style={chartBoxStyle}>
                    <h3>Complaints by Status</h3>
                    <Bar data={barData} />
                </div>
                <div style={chartBoxStyle}>
                    <h3>Complaints by Category</h3>
                    <Pie data={pieData} />
                </div>
            </div>

            {/* === Search and Filter Section === */}
            <div style={searchFilterStyle}>
                <input
                    type="text"
                    placeholder="Search by title..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={inputStyle}
                />
                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    style={inputStyle}
                >
                    <option value="All">All Statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Closed">Closed</option>
                </select>
                <button onClick={() => navigate("/report")} style={buttonStyle}>
                    Report New Issue
                </button>
            </div>

            {/* === Complaints List === */}
            <div style={cardContainerStyle}>
                {filteredComplaints.length === 0 && <p>No complaints found.</p>}
                {filteredComplaints.map((c) => (
                    <div key={c.id} style={cardStyle}>
                        <div>
                            <h3>{c.title}</h3>
                            <p><strong>Category:</strong> {c.category}</p>
                            <p><strong>Status:</strong> {c.status}</p>
                        </div>
                        <button
                            onClick={() => handleDelete(c.id)}
                            style={deleteButtonStyle}
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

// === Styles ===
const containerStyle = { maxWidth: "1000px", margin: "40px auto", padding: "20px" };
const chartContainerStyle = {
    display: "flex",
    justifyContent: "space-between",
    gap: "20px",
    flexWrap: "wrap",
};
const chartBoxStyle = {
    flex: 1,
    minWidth: "300px",
    background: "#f9f9f9",
    borderRadius: "10px",
    padding: "15px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
};
const searchFilterStyle = {
    display: "flex",
    gap: "10px",
    margin: "30px 0",
    flexWrap: "wrap",
};
const inputStyle = {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "16px",
    flex: 1,
    minWidth: "150px",
};
const buttonStyle = {
    padding: "10px 20px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
};
const cardContainerStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    marginBottom: "30px",
};
const cardStyle = {
    backgroundColor: "#f9f9f9",
    padding: "15px",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
};
const deleteButtonStyle = {
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "6px",
    padding: "8px 12px",
    cursor: "pointer",
};

export default CitizenDashboard;
