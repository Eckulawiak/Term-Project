import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import "./ProfessorDashboardPage.css";

const ProfessorDashboardPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div className="professor-dashboard-root">
        <div className="professor-dashboard-inner">
          {/* Overview Section */}
          <section className="professor-card professor-overview">
            <h2 className="professor-section-title">My Courses</h2>
            <p className="professor-section-subtitle">
              View student feedback and course analytics
            </p>

            <div className="professor-metrics">
              <div className="professor-metric">
                <div className="professor-label">Total Students</div>
                <div className="professor-value">333</div>
                <div className="professor-note">+12% from last semester</div>
              </div>
              <div className="professor-metric">
                <div className="professor-label">Feedback Received</div>
                <div className="professor-value">696</div>
                <div className="professor-note">76% response rate</div>
              </div>
              <div className="professor-metric">
                <div className="professor-label">Average Rating</div>
                <div className="professor-value">4.3 / 5.0</div>
              </div>
            </div>
          </section>

          {/* CS 101 Course Block */}
          <section className="professor-card professor-course">
            <div className="professor-course-header">
              <h3 className="professor-section-title">CS 101</h3>
              <p className="professor-section-subtitle">
                145 students • 24 lessons
              </p>
              <p className="professor-course-desc">
                Introduction to Computer Science
              </p>
            </div>

            <div className="professor-course-stats">
              <div>
                <div className="professor-label">Total Feedback</div>
                <div className="professor-value">342</div>
              </div>
              <div>
                <div className="professor-label">Avg Rating</div>
                <div className="professor-value">4.3</div>
              </div>
              <div>
                <div className="professor-label">Response Rate</div>
                <div className="professor-value">87%</div>
              </div>
              <div>
                <div className="professor-label">Satisfaction</div>
                <div className="professor-value">86%</div>
              </div>
            </div>

            <div className="professor-actions">
              <button
                className="professor-view-btn"
                onClick={() => navigate("/view-feedback")}
              >
                View Feedback
              </button>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default ProfessorDashboardPage;
