import React from "react";
import "./LessonFeedbackPage.css";
import Navbar from "./Navbar";

type LessonFeedback = {
  studentName: string;
  clarity: number; // 1–10
  engagement: number; // 1–10
  pacing: number; // 1–10
  relevance: number; // 1–10
  overallRating: number; // 1–5
  comments?: string;
};

const mockFeedback: LessonFeedback[] = [
  {
    studentName: "Alex M.",
    clarity: 8,
    engagement: 9,
    pacing: 7,
    relevance: 9,
    overallRating: 4,
    comments: "Loved the examples, they made the concepts click.",
  },
  {
    studentName: "Jordan S.",
    clarity: 7,
    engagement: 8,
    pacing: 6,
    relevance: 8,
    overallRating: 4,
    comments: "Pacing felt a little fast in the middle, but overall very good.",
  },
  {
    studentName: "Taylor R.",
    clarity: 9,
    engagement: 9,
    pacing: 8,
    relevance: 10,
    overallRating: 5,
    comments: "This really connected to what we’re doing in projects.",
  },
  {
    studentName: "Chris L.",
    clarity: 8,
    engagement: 7,
    pacing: 7,
    relevance: 8,
    overallRating: 4,
  },
];

const average = (values: number[]) =>
  values.length === 0
    ? 0
    : Number(
        (values.reduce((sum, v) => sum + v, 0) / values.length).toFixed(1)
      );

const LessonFeedbackPage: React.FC = () => {
  const totalResponses = mockFeedback.length;

  const avgClarity = average(mockFeedback.map((f) => f.clarity));
  const avgEngagement = average(mockFeedback.map((f) => f.engagement));
  const avgPacing = average(mockFeedback.map((f) => f.pacing));
  const avgRelevance = average(mockFeedback.map((f) => f.relevance));
  const avgOverall = average(mockFeedback.map((f) => f.overallRating));

  const comments = mockFeedback
    .map((f) => f.comments?.trim())
    .filter((c): c is string => !!c && c.length > 0);

  return (
    <>
      <Navbar />
      <div className="lesson-feedback-page-root">
        <div className="lesson-feedback-page-inner">
          <header className="lf-header-card">
            <h1 className="lf-title">Lesson Feedback Summary</h1>
            <p className="lf-subtitle">
              Lesson:{" "}
              <span className="lf-pill">Intro to Sorting Algorithms</span>
            </p>
            <p className="lf-meta">
              Responses collected: <strong>{totalResponses}</strong>
            </p>
          </header>

          <section className="lf-card">
            <h2 className="lf-section-title">Averages</h2>
            <p className="lf-section-subtitle">
              Aggregated scores from all submitted student feedback.
            </p>

            <div className="lf-metrics-grid">
              <div className="lf-metric">
                <span className="lf-metric-label">Clarity</span>
                <span className="lf-metric-value">{avgClarity}/10</span>
              </div>
              <div className="lf-metric">
                <span className="lf-metric-label">Engagement</span>
                <span className="lf-metric-value">{avgEngagement}/10</span>
              </div>
              <div className="lf-metric">
                <span className="lf-metric-label">Pacing</span>
                <span className="lf-metric-value">{avgPacing}/10</span>
              </div>
              <div className="lf-metric">
                <span className="lf-metric-label">Relevance</span>
                <span className="lf-metric-value">{avgRelevance}/10</span>
              </div>
              <div className="lf-metric lf-metric-wide">
                <span className="lf-metric-label">Overall Rating</span>
                <span className="lf-metric-value">{avgOverall}/5 ⭐</span>
              </div>
            </div>
          </section>

          <section className="lf-card">
            <h2 className="lf-section-title">Student Comments</h2>
            <p className="lf-section-subtitle">
              Optional written feedback from students (exact wording).
            </p>

            {comments.length === 0 ? (
              <p className="lf-empty-text">No written comments yet.</p>
            ) : (
              <ul className="lf-comments-list">
                {comments.map((comment, idx) => (
                  <li key={idx} className="lf-comment-item">
                    {comment}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </>
  );
};

export default LessonFeedbackPage;
