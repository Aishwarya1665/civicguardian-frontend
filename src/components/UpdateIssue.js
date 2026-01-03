import React, { useState } from "react";

function UpdateIssue() {
    const [issueId, setIssueId] = useState("");
    const [status, setStatus] = useState("");
    const [adminId, setAdminId] = useState(""); // NEW: adminId input

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(
                `http://localhost:8080/api/issues/update/${issueId}?status=${status}&adminId=${adminId}`,
                { method: "PUT" }
            );

            const data = await response.json();

            if (response.ok) {
                alert("Success: " + data.message);
            } else {
                alert("Failed: " + data.message);
            }
        } catch (err) {
            console.error(err);
            alert("Error connecting to backend!");
        }
    };

    return (
        <div>
            <h2>Update Issue Status</h2>
            <form onSubmit={handleUpdate}>
                <input
                    type="number"
                    placeholder="Issue ID"
                    value={issueId}
                    onChange={(e) => setIssueId(e.target.value)}
                    required
                />
                <input
                    type="number"
                    placeholder="Admin ID"
                    value={adminId}
                    onChange={(e) => setAdminId(e.target.value)}
                    required
                />
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    required
                >
                    <option value="">Select Status</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                </select>
                <button type="submit">Update</button>
            </form>
        </div>
    );
}

export default UpdateIssue;
