import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ReportIssue from "./pages/ReportIssue";
import TrackStatus from "./pages/TrackStatus";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import CitizenDashboard from "./pages/CitizenDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import MapView from "./pages/MapView";
import UpdateIssue from "./components/UpdateIssue";
import AllIssues from "./components/AllIssues";
import "./App.css";
import "leaflet/dist/leaflet.css";
import FeedbackWall from "./pages/FeedbackWall";

function App() {
    return (
        <Router>
            <div className="flex flex-col min-h-screen">
                <Navbar />
                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/report" element={<ReportIssue />} />
                        <Route path="/track" element={<TrackStatus />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                        <Route path="/citizen-dashboard" element={<CitizenDashboard />} />
                        <Route path="/admin-dashboard" element={<AdminDashboard />} />
                        <Route path="/map-view" element={<MapView />} />
                        <Route path="/update-issue" element={<UpdateIssue />} />
                        <Route path="/all-issues" element={<AllIssues />} />
                        <Route path="/feedback" element={<FeedbackWall />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    );
}

export default App;
