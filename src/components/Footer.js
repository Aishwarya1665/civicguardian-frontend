import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaEnvelope } from "react-icons/fa";

function Footer() {
    return (
        <footer style={footerStyle}>
            <div style={containerStyle}>
                {/* Contact Info */}
                <div>
                    <h3>CivicGuardian</h3>
                    <p>Email: support@civicguardian.com</p>
                    <p>Phone: +91 7569135751</p>
                </div>

                {/* Social Media */}
                <div style={socialStyle}>
                    <h3>Follow Us</h3>
                    <div style={iconsStyle}>
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={iconLink}>
                            <FaFacebook size={24} />
                        </a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={iconLink}>
                            <FaTwitter size={24} />
                        </a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={iconLink}>
                            <FaInstagram size={24} />
                        </a>
                        <a href="mailto:support@civicguardian.com" style={iconLink}>
                            <FaEnvelope size={24} />
                        </a>
                    </div>
                </div>
            </div>
            <p style={{ textAlign: "center", marginTop: "20px", fontSize: "14px", color: "#ccc" }}>
                © {new Date().getFullYear()} CivicGuardian. All rights reserved.
            </p>
        </footer>
    );
}

const footerStyle = {
    backgroundColor: "#2563eb",
    color: "white",
    padding: "40px 20px 20px 20px",
    marginTop: "50px",
};

const containerStyle = {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "20px",
    maxWidth: "1000px",
    margin: "0 auto",
};

const socialStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
};

const iconsStyle = {
    display: "flex",
    gap: "15px",
    marginTop: "5px",
};

const iconLink = { color: "white", transition: "color 0.2s" };

export default Footer;
