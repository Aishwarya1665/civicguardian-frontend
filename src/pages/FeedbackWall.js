import React, { useState } from "react";

function FeedbackWall() {
    const [feedbacks, setFeedbacks] = useState([
        { name: "Aarav", message: "Great work fixing the streetlights in my area!" },
        { name: "Meera", message: "Please add more garbage bins in the park." },
    ]);
    const [newFeedback, setNewFeedback] = useState({ name: "", message: "" });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!newFeedback.name || !newFeedback.message) return alert("Please fill both fields!");
        setFeedbacks([...feedbacks, newFeedback]);
        setNewFeedback({ name: "", message: "" });
    };

    return (
        <div style={container}>
            <h1 style={{ textAlign: "center", marginBottom: "20px" }}>💬 Public Feedback Wall</h1>

            <form onSubmit={handleSubmit} style={formStyle}>
                <input
                    type="text"
                    placeholder="Your Name"
                    value={newFeedback.name}
                    onChange={(e) => setNewFeedback({ ...newFeedback, name: e.target.value })}
                    style={inputStyle}
                />
                <textarea
                    placeholder="Share your feedback..."
                    value={newFeedback.message}
                    onChange={(e) => setNewFeedback({ ...newFeedback, message: e.target.value })}
                    style={textareaStyle}
                />
                <button type="submit" style={buttonStyle}>Post Feedback</button>
            </form>

            <div style={wallStyle}>
                {feedbacks.map((fb, i) => (
                    <div key={i} style={cardStyle}>
                        <strong>{fb.name}</strong>
                        <p>{fb.message}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

// 🎨 Inline Styles
const container = { maxWidth: "800px", margin: "50px auto", padding: "20px" };
const formStyle = { display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" };
const inputStyle = { padding: "10px", fontSize: "16px", borderRadius: "6px", border: "1px solid #ccc" };
const textareaStyle = { ...inputStyle, height: "100px", resize: "none" };
const buttonStyle = { padding: "10px 15px", backgroundColor: "#2563eb", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" };
const wallStyle = { display: "flex", flexDirection: "column", gap: "10px" };
const cardStyle = { backgroundColor: "#f9f9f9", padding: "15px", borderRadius: "8px", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" };

export default FeedbackWall;
