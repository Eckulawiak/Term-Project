import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "./Navbar";
import "./ViewFeedbackPage.css";
import client from "./api/client";

interface LessonSummary {
  lessonId: string;
  lessonNumber: number;
  title: string;
  feedbackCount: number;
  avgOverallRating: number;
}

const renderStars = (rating: number) => {
  const full = Math.round(rating);
  return (
    <>
      {"★".repeat(full)}
      {"☆".repeat(5 - full)}
    </>
  );
};

const ViewFeedbackPage: React.FC = () => {
  const navigate = useNavigate();
  const { courseId } = useParams<{ courseId: string }>();

  const [lessons, setLessons] = useState<LessonSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!courseId) return;

    const fetchData = async () => {
      try {
        const lessonsRes = await client.get(`/courses/${courseId}/lessons`);
        const lessonList = lessonsRes.data;

        const summaries: LessonSummary[] = await Promise.all(
          lessonList.map(async (lesson: { _id: string; lessonNumber: number; title: string }) => {
            const summaryRes = await client.get(`/lessons/${lesson._id}/feedback-summary`);
            return {
              lessonId: lesson._id,
              lessonNumber: lesson.lessonNumber,
              title: lesson.title,
              feedbackCount: summaryRes.data.count,
              avgOverallRating: summaryRes.data.avgOverallRating,
            };
          })
        );

        setLessons(summaries);
      } catch {
        setError("Failed to load feedback data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [courseId]);

  return (
    <>
      <Navbar />
      <div className="feedback-view-root">
        <div className="feedback-view-inner">
          <h2 className="feedback-view-title">Lessons Overview</h2>
          <p className="feedback-view-subtitle">Feedback summary by lesson</p>

          {loading && <p style={{ padding: "1rem" }}>Loading…</p>}
          {error && <p style={{ padding: "1rem", color: "red" }}>{error}</p>}

          <div className="lesson-grid">
            {lessons.map((lesson) => (
              <div key={lesson.lessonId} className="lesson-card">
                <h3 className="lesson-number">Lesson {lesson.lessonNumber}</h3>
                <p className="lesson-feedback">💬 {lesson.feedbackCount} feedback</p>
                <p className="lesson-title">{lesson.title}</p>
                <div className="lesson-rating">
                  {renderStars(lesson.avgOverallRating)}
                </div>
                <p className="lesson-average">
                  {lesson.avgOverallRating > 0
                    ? `${lesson.avgOverallRating} average`
                    : "No ratings yet"}
                </p>
                <button
                  className="lesson-details-btn"
                  onClick={() => navigate(`/lesson-feedback/${lesson.lessonId}`)}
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
