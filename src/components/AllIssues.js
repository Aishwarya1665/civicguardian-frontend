import React, { useEffect, useState } from "react";
import api from "../utils/api";

const AllIssues = () => {
    const [issues, setIssues] = useState([]);

    useEffect(() => {
        const fetchIssues = async () => {
            try {
                const response = await api.get("/issues/all");
                setIssues(response.data);
            } catch (error) {
                console.error("Error fetching issues:", error);
            }
        };

        fetchIssues();
    }, []);

    return (
        <div>
            <h2>All Issues</h2>
            <ul>
                {issues.map((issue) => (
                    <li key={issue.id}>
                        {issue.title} - {issue.status}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default AllIssues;
