
import React, { useState } from "react";
import "./Dashboard.css";

import EligibleScholarships from "./EligibleScholarships";
import GovernmentSchemes from "./GovernmentSchemes";
import StudentProfile from "./StudentProfile";
import AIChat from "../components/AIChat";

function Dashboard({ user, onLogout }) {
  const [activePage, setActivePage] = useState("dashboard");

  // Open the selected page
  if (activePage === "profile") {
    return (
      <StudentProfile
        user={user}
        onBack={() => setActivePage("dashboard")}
      />
    );
  }

  if (activePage === "eligible") {
    return (
      <EligibleScholarships
        user={user}
        onBack={() => setActivePage("dashboard")}
      />
    );
  }

  if (activePage === "schemes") {
    return (
      <GovernmentSchemes
        onBack={() => setActivePage("dashboard")}
      />
    );
  }

  if (activePage === "ai-chat") {
    return (
      <AIChat
        userId={user?.id}
        onBack={() => setActivePage("dashboard")}
      />
    );
  }

  // Main dashboard
  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="logo">
          Scholar<span>AI</span>
        </div>

        <button className="login-btn" onClick={onLogout}>
          Logout
        </button>
      </nav>

      <div className="dashboard-content">
        <h1>
          Welcome, {user?.full_name || "Student"}! 👋
        </h1>

        <p>Your ScholarAI journey starts here.</p>

        <div className="dashboard-grid">

          {/* Find Scholarships */}
          <div
            className="dashboard-card"
            onClick={() => setActivePage("eligible")}
            style={{ cursor: "pointer" }}
          >
            <h2>🎓</h2>
            <h3>Find Scholarships</h3>
            <p>
              Discover scholarships for which you meet the
              eligibility criteria.
            </p>
          </div>

          {/* Government Schemes */}
          <div
            className="dashboard-card"
            onClick={() => setActivePage("schemes")}
            style={{ cursor: "pointer" }}
          >
            <h2>🏛️</h2>
            <h3>Government Schemes</h3>
            <p>
              Explore all available government financial
              assistance programs.
            </p>
          </div>

          {/* Student Profile */}
          <div
            className="dashboard-card"
            onClick={() => setActivePage("profile")}
            style={{ cursor: "pointer" }}
          >
            <h2>👤</h2>
            <h3>My Profile</h3>
            <p>
              View and manage your student information.
            </p>
          </div>

          {/* AI Assistant */}
          <div
            className="dashboard-card"
            onClick={() => setActivePage("ai-chat")}
            style={{ cursor: "pointer" }}
          >
            <h2>🤖</h2>
            <h3>AI Assistant</h3>
            <p>
              Get personalized scholarship guidance from
              your AI assistant.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;
