import React, { useState } from "react";
import axios from "axios";

function ReportIssue() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        title: "",
        description: "",
        category: "Potholes",
        location: "",
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    // Handle input changes
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const response = await axios.post(
                "http://localhost:8080/api/complaints/submit",
                formData
            );
            console.log(response.data);
            setMessage("Issue submitted successfully!");
            setFormData({
                name: "",
                email: "",
                title: "",
                description: "",
                category: "Potholes",
                location: "",
            });
        } catch (error) {
            console.error(error);
            setMessage("Error submitting the issue. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            style={{
                padding: "50px",
                maxWidth: "600px",
                margin: "0 auto",
                animation: "slideUp 0.8s forwards",
            }}
        >
            <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
                Report an Issue
            </h1>
            <p style={{ textAlign: "center", marginBottom: "30px" }}>
                Fill out the form below to submit a civic issue.
            </p>

            {message && (
                <div
                    style={{
                        textAlign: "center",
                        marginBottom: "20px",
                        color: message.includes("Error") ? "red" : "green",
                    }}
                >
                    {message}
                </div>
            )}

            <form
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: "15px" }}
            >
                <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                />
                <input
                    type="text"
                    name="title"
                    placeholder="Issue Title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                />
                <textarea
                    name="description"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    rows="4"
                    style={inputStyle}
                />
                <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    style={inputStyle}
                >
                    <option>Potholes</option>
                    <option>Streetlights</option>
                    <option>Garbage</option>
                    <option>Water Supply</option>
                    <option>Other</option>
                </select>
                <input
                    type="text"
                    name="location"
                    placeholder="Location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                />
                <button
                    type="submit"
                    disabled={loading}
                    style={buttonStyle}
                >
                    {loading ? "Submitting..." : "Submit"}
                </button>
            </form>
        </div>
    );
}

const inputStyle = {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "16px",
    outline: "none",
};

const buttonStyle = {
    padding: "15px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    transition: "transform 0.2s",
};

export default ReportIssue;
