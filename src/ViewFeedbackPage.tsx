import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import "./ViewFeedbackPage.css";

const lessons = [
  {
    number: 1,
    title: "Course Introduction & Syllabus Overview",
    feedbackCount: 24,
    averageRating: 5.0,
  },
  {
    number: 2,
    title: "What is Computer Science?",
    feedbackCount: 22,
    averageRating: 3.5,
  },
  {
    number: 3,
    title: "Binary Numbers and Data Representation",
    feedbackCount: 18,
    averageRating: 3.5,
  },
  {
    number: 4,
    title: "Introduction to Programming Concepts",
    feedbackCount: 15,
    averageRating: 0,
  },
];

// Helper to render full + empty stars
const renderStars = (rating: number) => {
  const fullStars = Math.round(rating); // round to nearest whole star
  const emptyStars = 5 - fullStars;
  return (
    <>
      {"★".repeat(fullStars)}
      {"☆".repeat(emptyStars)}
    </>
  );
};

const ViewFeedbackPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div className="feedback-view-root">
        <div className="feedback-view-inner">
          <h2 className="feedback-view-title">Lessons Overview</h2>
          <p className="feedback-view-subtitle">Feedback summary by lesson</p>

          <div className="lesson-grid">
            {lessons.map((lesson) => (
              <div key={lesson.number} className="lesson-card">
                <h3 className="lesson-number">Lesson {lesson.number}</h3>
                <p className="lesson-feedback">
                  💬 {lesson.feedbackCount} feedback
                </p>
                <p className="lesson-title">{lesson.title}</p>
                <div className="lesson-rating">
                  {renderStars(lesson.averageRating)}
                </div>
                <p className="lesson-average">{lesson.averageRating} average</p>
                <button
                  className="lesson-details-btn"
                  onClick={() => navigate("/lesson-feedback")}
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ViewFeedbackPage;
