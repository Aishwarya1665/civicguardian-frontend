import React, { useEffect } from "react";

function Notification({ message, type = "info", onClose }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose(); // Auto-close after 3 seconds
        }, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    if (!message) return null;

    const styles = {
        position: "fixed",
        top: "20px",
        right: "20px",
        backgroundColor:
            type === "success"
                ? "#4CAF50"
                : type === "error"
                    ? "#f44336"
                    : "#2196F3",
        color: "white",
        padding: "15px 25px",
        borderRadius: "8px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
        fontSize: "16px",
        zIndex: 1000,
        animation: "slideIn 0.3s ease-out",
    };

    return <div style={styles}>{message}</div>;
}

export default Notification;
