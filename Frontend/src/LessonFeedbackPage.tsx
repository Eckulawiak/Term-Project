import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./LessonFeedbackPage.css";
import Navbar from "./Navbar";
import client from "./api/client";

interface FeedbackEntry {
  _id: string;
  studentId: { firstName: string; lastName: string } | null;
  clarityRating: number;
  engagementRating: number;
  pacingRating: number;
  relevanceRating: number;
  overallRating: number;
  suggestions: string;
}

interface Summary {
  title: string;
  count: number;
  avgClarity: number;
  avgEngagement: number;
  avgPacing: number;
  avgRelevance: number;
  avgOverall: number;
}

const LessonFeedbackPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();

  const [entries, setEntries] = useState<FeedbackEntry[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!lessonId) return;

    const fetchData = async () => {
      try {
        const [feedbackRes, lessonRes, summaryRes] = await Promise.all([
          client.get(`/lessons/${lessonId}/feedback`),
          client.get(`/lessons/${lessonId}`),
          client.get(`/lessons/${lessonId}/feedback-summary`),
        ]);

        setEntries(feedbackRes.data);
        setSummary({
          title: lessonRes.data.title,
          count: summaryRes.data.count,
          avgClarity: summaryRes.data.avgClarityRating,
          avgEngagement: summaryRes.data.avgEngagementRating,
          avgPacing: summaryRes.data.avgPacingRating,
          avgRelevance: summaryRes.data.avgRelevanceRating,
          avgOverall: summaryRes.data.avgOverallRating,
        });
      } catch {
        setError("Failed to load lesson feedback.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [lessonId]);

  const comments = entries
    .map((f) => f.suggestions?.trim())
    .filter((c): c is string => !!c && c.length > 0);

  return (
    <>
      <Navbar />
      <div className="lesson-feedback-page-root">
        <div className="lesson-feedback-page-inner">

          <header className="lf-header-card">
            <h1 className="lf-title">Lesson Feedback Summary</h1>
            {summary && (
              <>
                <p className="lf-subtitle">
                  Lesson: <span className="lf-pill">{summary.title}</span>
                </p>
                <p className="lf-meta">
                  Responses collected: <strong>{summary.count}</strong>
                </p>
              </>
            )}
          </header>

          {loading && <p style={{ padding: "1rem" }}>Loading…</p>}
          {error && <p style={{ padding: "1rem", color: "red" }}>{error}</p>}

          {summary && (
            <section className="lf-card">
              <h2 className="lf-section-title">Averages</h2>
              <p className="lf-section-subtitle">
                Aggregated scores from all submitted student feedback.
              </p>
              <div className="lf-metrics-grid">
                <div className="lf-metric">
                  <span className="lf-metric-label">Clarity</span>
                  <span className="lf-metric-value">{summary.avgClarity}/10</span>
                </div>
                <div className="lf-metric">
                  <span className="lf-metric-label">Engagement</span>
                  <span className="lf-metric-value">{summary.avgEngagement}/10</span>
                </div>
                <div className="lf-metric">
                  <span className="lf-metric-label">Pacing</span>
                  <span className="lf-metric-value">{summary.avgPacing}/10</span>
                </div>
                <div className="lf-metric">
                  <span className="lf-metric-label">Relevance</span>
                  <span className="lf-metric-value">{summary.avgRelevance}/10</span>
                </div>
                <div className="lf-metric lf-metric-wide">
                  <span className="lf-metric-label">Overall Rating</span>
                  <span className="lf-metric-value">{summary.avgOverall}/5 ⭐</span>
                </div>
              </div>
            </section>
          )}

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
