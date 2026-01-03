import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const MapView = () => {
    const [position, setPosition] = useState([20.5937, 78.9629]); // Default: India center
    const [userLocation, setUserLocation] = useState(null);
    const [filter, setFilter] = useState("All");

    // 10 sample complaints across India 🌏
    const [complaints] = useState([
        { id: 1, title: "Garbage not collected", description: "Overflowing garbage near MG Road.", latitude: 12.9716, longitude: 77.5946, status: "Pending" }, // Bangalore
        { id: 2, title: "Street light not working", description: "Dark street near Anna Nagar.", latitude: 13.0827, longitude: 80.2707, status: "In Progress" }, // Chennai
        { id: 3, title: "Water leakage", description: "Major water leak in Sector 18.", latitude: 28.6139, longitude: 77.209, status: "Resolved" }, // Delhi
        { id: 4, title: "Potholes on road", description: "Potholes causing accidents on JP Road.", latitude: 19.076, longitude: 72.8777, status: "Pending" }, // Mumbai
        { id: 5, title: "Broken drainage cover", description: "Broken cover posing risk near market.", latitude: 17.385, longitude: 78.4867, status: "In Progress" }, // Hyderabad
        { id: 6, title: "Illegal dumping", description: "Garbage dumped in empty plots.", latitude: 22.5726, longitude: 88.3639, status: "Pending" }, // Kolkata
        { id: 7, title: "Traffic light malfunction", description: "Signal not working at MG Road junction.", latitude: 23.0225, longitude: 72.5714, status: "Resolved" }, // Ahmedabad
        { id: 8, title: "Overflowing manhole", description: "Sewage overflow near residential area.", latitude: 15.2993, longitude: 74.124, status: "In Progress" }, // Goa
        { id: 9, title: "Damaged park bench", description: "Park furniture broken in public garden.", latitude: 26.9124, longitude: 75.7873, status: "Resolved" }, // Jaipur
        { id: 10, title: "Noise pollution", description: "Loud music from bars past midnight.", latitude: 18.5204, longitude: 73.8567, status: "Pending" }, // Pune
    ]);

    // Locate user's current position
    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const { latitude, longitude } = pos.coords;
                    setPosition([latitude, longitude]);
                    setUserLocation([latitude, longitude]);
                },
                () => console.warn("Geolocation permission denied.")
            );
        }
    }, []);

    const complaintIcon = new L.Icon({
        iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
        iconSize: [32, 32],
    });

    const userIcon = new L.Icon({
        iconUrl: "https://cdn-icons-png.flaticon.com/512/64/64113.png",
        iconSize: [35, 35],
    });

    // Filter complaints by status
    const filteredComplaints =
        filter === "All"
            ? complaints
            : complaints.filter((c) => c.status === filter);

    const count = {
        total: complaints.length,
        pending: complaints.filter((c) => c.status === "Pending").length,
        progress: complaints.filter((c) => c.status === "In Progress").length,
        resolved: complaints.filter((c) => c.status === "Resolved").length,
    };

    return (
        <div style={{ height: "100vh", width: "100%" }}>
            {/* Overview Box */}
            <div
                style={{
                    position: "absolute",
                    top: 80, // lowered to show navbar clearly
                    left: 20,
                    zIndex: 999,
                    backgroundColor: "white",
                    padding: "15px 20px",
                    borderRadius: "10px",
                    boxShadow: "0px 2px 8px rgba(0,0,0,0.2)",
                }}
            >
                <h3 style={{ marginBottom: "10px", color: "#2563eb" }}>
                    🗺️ City Complaints Overview
                </h3>

                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    style={{
                        padding: "8px 10px",
                        borderRadius: "6px",
                        border: "1px solid #2563eb",
                        outline: "none",
                        marginBottom: "10px",
                    }}
                >
                    <option value="All">All Complaints</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                </select>

                <div style={{ fontSize: "14px", color: "#333" }}>
                    <p>📋 Total: <b>{count.total}</b></p>
                    <p>⏳ Pending: <b style={{ color: "red" }}>{count.pending}</b></p>
                    <p>🔧 In Progress: <b style={{ color: "orange" }}>{count.progress}</b></p>
                    <p>✅ Resolved: <b style={{ color: "green" }}>{count.resolved}</b></p>
                </div>
            </div>

            <MapContainer
                center={position}
                zoom={5}
                style={{ height: "100%", width: "100%" }}
            >
                <TileLayer
                    attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {/* User Location Marker */}
                {userLocation && (
                    <Marker position={userLocation} icon={userIcon}>
                        <Popup>You are here 🧭</Popup>
                    </Marker>
                )}

                {/* Complaint Markers */}
                {filteredComplaints.map((complaint) => (
                    <Marker
                        key={complaint.id}
                        position={[complaint.latitude, complaint.longitude]}
                        icon={complaintIcon}
                    >
                        <Popup>
                            <strong>{complaint.title}</strong>
                            <br />
                            {complaint.description}
                            <br />
                            <b>Status:</b>{" "}
                            <span
                                style={{
                                    color:
                                        complaint.status === "Resolved"
                                            ? "green"
                                            : complaint.status === "In Progress"
                                                ? "orange"
                                                : "red",
                                }}
                            >
                {complaint.status}
              </span>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};

export default MapView;
