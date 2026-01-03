import React, { useState } from "react";

function TrackStatus() {
    const [input, setInput] = useState("");
    const [status, setStatus] = useState("");

    const handleSearch = () => {
        // Dummy logic – later you’ll connect this with backend API
        if (input.trim() !== "") {
            setStatus("Complaint found! Status: In Progress 🚧");
        } else {
            setStatus("Please enter a valid Complaint ID or Email.");
        }
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.heading}>Track Complaint Status</h1>

            <div style={styles.searchBox}>
                <input
                    type="text"
                    placeholder="Enter Complaint ID or Email"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    style={styles.input}
                />
                <button onClick={handleSearch} style={styles.button}>
                    Search
                </button>
            </div>

            {status && <p style={styles.result}>{status}</p>}
        </div>
    );
}

const styles = {
    container: {
        textAlign: "center",
        padding: "60px 20px",
        backgroundColor: "#f9f9f9",
        minHeight: "100vh",
    },
    heading: {
        fontSize: "28px",
        fontWeight: "bold",
        marginBottom: "30px",
        color: "#1e3a8a",
    },
    searchBox: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
        maxWidth: "600px",
        margin: "0 auto",
    },
    input: {
        flex: 1,
        padding: "12px 15px",
        fontSize: "16px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        outline: "none",
    },
    button: {
        padding: "12px 25px",
        fontSize: "16px",
        backgroundColor: "#2563eb",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        transition: "background-color 0.2s",
    },
    result: {
        marginTop: "25px",
        fontSize: "18px",
        color: "#333",
    },
};

export default TrackStatus;
