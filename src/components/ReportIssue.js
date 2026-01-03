import React, { useState } from "react";
import api from "../utils/api";

const ReportIssue = () => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post("/issues/report", {
                userId: 1, // hardcoded for testing
                title,
                description,
                category,
            });
            console.log("Issue submitted:", response.data);
            alert("Issue submitted successfully!");
        } catch (error) {
            console.error("Error submitting issue:", error);
            alert("Failed to submit issue");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />
            <textarea
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
            />
            <input
                type="text"
                placeholder="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
            />
            <button type="submit">Submit Issue</button>
        </form>
    );
};

export default ReportIssue;
