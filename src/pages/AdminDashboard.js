import React, { useState, useEffect } from "react";
import axios from "axios";

function AdminDashboard() {
    const [complaints, setComplaints] = useState([]);
    const [statusUpdate, setStatusUpdate] = useState({});

    // ✅ Fetch all complaints from backend
    useEffect(() => {
        axios.get("http://localhost:8080/api/issues/all")
            .then(res => {
                setComplaints(res.data);

                // Initialize statusUpdate state
                const initialStatus = {};
                res.data.forEach(c => { initialStatus[c.id] = c.status; });
                setStatusUpdate(initialStatus);
            })
            .catch(err => console.error(err));
    }, []);

    // ✅ Handle status dropdown change
    const handleStatusChange = (complaintId, newStatus) => {
        setStatusUpdate({ ...statusUpdate, [complaintId]: newStatus });
    };

    // ✅ Update issue status in backend
    const handleUpdate = async (complaintId) => {
        try {
            const newStatus = statusUpdate[complaintId];

            // Replace `1` with the actual logged-in adminId if needed
            await axios.put(
                `http://localhost:8080/api/issues/update/${complaintId}`,
                null, // no body
                { params: { status: newStatus, adminId: 1 } } // query params
            );

            // Update frontend display
            setComplaints(prev =>
                prev.map(c => c.id === complaintId ? { ...c, status: newStatus } : c)
            );

            alert("✅ Status updated successfully!");
        } catch (error) {
            console.error("Error updating status:", error);
            alert("❌ Failed to update status. Check backend endpoint and adminId!");
        }
    };

    return (
        <div style={containerStyle}>
            <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Admin Dashboard</h1>

            <div style={cardContainerStyle}>
                {complaints.map(c => (
                    <div key={c.id} style={cardStyle}>
                        <h3>{c.title}</h3>
                        <p><strong>Category:</strong> {c.category}</p>
                        <p><strong>Description:</strong> {c.description}</p>
                        <p><strong>Status:</strong> {c.status}</p>

                        <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                            <select
                                value={statusUpdate[c.id] || ""}
                                onChange={(e) => handleStatusChange(c.id, e.target.value)}
                                style={selectStyle}
                            >
                                <option value="Pending">Pending</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Resolved">Resolved</option>
                            </select>
                            <button onClick={() => handleUpdate(c.id)} style={buttonStyle}>
                                Update Status
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

const containerStyle = { maxWidth: "900px", margin: "50px auto", padding: "20px" };
const cardContainerStyle = { display: "flex", flexDirection: "column", gap: "15px" };
const cardStyle = { backgroundColor: "#f9f9f9", padding: "15px", borderRadius: "8px", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" };
const selectStyle = { padding: "8px", borderRadius: "6px", border: "1px solid #ccc" };
const buttonStyle = { padding: "8px 15px", backgroundColor: "#2563eb", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" };

export default AdminDashboard;
