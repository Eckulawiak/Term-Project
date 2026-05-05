import React, { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./FeedbackFormPage.css";
import "./StudentFeedbackForm.css";
import Navbar from "./Navbar";
import { useAuth } from "./AuthContext";
import client from "./api/client";

export interface FeedbackValues {
  clarity: number;
  engagement: number;
  pacing: number;
  relevance: number;
  overallRating: number;
  comments: string;
}

interface ExistingFeedback {
  _id: string;
  studentId: { _id: string } | string;
  clarityRating: number;
  engagementRating: number;
  pacingRating: number;
  relevanceRating: number;
  overallRating: number;
  suggestions: string;
}

const FeedbackFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
  const { user } = useAuth();

  const [values, setValues] = useState<FeedbackValues>({
    clarity: 7,
    engagement: 8,
    pacing: 6,
    relevance: 9,
    overallRating: 4,
    comments: "",
  });
  const [existingFeedbackId, setExistingFeedbackId] = useState<string | null>(null);
  const [loadingExisting, setLoadingExisting] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!lessonId || !user) {
      setLoadingExisting(false);
      return;
    }

    client
      .get(`/lessons/${lessonId}/feedback`)
      .then((res) => {
        const existing = (res.data as ExistingFeedback[]).find((f) => {
          const id = typeof f.studentId === "object" ? f.studentId._id : f.studentId;
          return id === user._id;
        });
        if (existing) {
          setExistingFeedbackId(existing._id);
          setValues({
            clarity: existing.clarityRating,
            engagement: existing.engagementRating,
            pacing: existing.pacingRating,
            relevance: existing.relevanceRating,
            overallRating: existing.overallRating,
            comments: existing.suggestions ?? "",
          });
        }
      })
      .catch(() => {})
      .finally(() => setLoadingExisting(false));
  }, [lessonId, user]);

  const handleSliderChange = (field: keyof FeedbackValues, val: number) => {
    setValues((prev) => ({ ...prev, [field]: val }));
  };

  const handleStarClick = (rating: number) => {
    setValues((prev) => ({ ...prev, overallRating: rating }));
  };

  const handleCommentsChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValues((prev) => ({ ...prev, comments: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !courseId || !lessonId) {
      setError("Missing session data — please log out and log back in.");
      return;
    }

    setSubmitting(true);
    setError("");

    const payload = {
      lessonId,
      courseId,
      studentId: user._id,
      clarityRating: values.clarity,
      engagementRating: values.engagement,
      pacingRating: values.pacing,
      relevanceRating: values.relevance,
      overallRating: values.overallRating,
      suggestions: values.comments,
    };

    try {
      if (existingFeedbackId) {
        await client.put(`/feedback/${existingFeedbackId}`, payload);
      } else {
        await client.post("/feedback", payload);
      }
      navigate(`/course/${courseId}`);
    } catch (err: unknown) {
      console.error("Feedback submission error:", err);
      const axiosErr = err as { response?: { status?: number; data?: { error?: string } } };
      const status = axiosErr?.response?.status;
      const serverMsg = axiosErr?.response?.data?.error;
      const msg = serverMsg
        ?? (status === 401 ? "Session expired — please log out and log back in."
          : status ? `Server error (${status}) — check the browser console.`
          : "Network error — make sure the backend server is running.");
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => navigate(`/course/${courseId}`);

  const isEditing = !!existingFeedbackId;

  if (loadingExisting) {
    return (
      <>
        <Navbar />
        <div className="feedback-page-root">
          <div className="feedback-page-inner">
            <p style={{ padding: "2rem" }}>Loading…</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="feedback-page-root">
        <div className="feedback-page-inner">
          <form className="sf-form" onSubmit={handleSubmit}>
            {error && (
              <div style={{ background: "#fee2e2", border: "1px solid #f87171", borderRadius: "8px", padding: "0.75rem 1rem", color: "#b91c1c", fontWeight: 500 }}>
                {error}
              </div>
            )}

            {/* Content Quality */}
            <section className="sf-card">
              <h2 className="sf-section-title">Content Quality</h2>
              <p className="sf-section-subtitle">
                Rate different aspects of this lesson on a scale of 1–10
              </p>

              {(
                [
                  { field: "clarity",    label: "Clarity",    helper: "How clear and understandable was the content?" },
                  { field: "engagement", label: "Engagement", helper: "How engaging and interesting was the lesson?" },
                  { field: "pacing",     label: "Pacing",     helper: "Was the pace appropriate for the content?" },
                  { field: "relevance",  label: "Relevance",  helper: "How relevant is this content to your learning goals?" },
                ] as const
              ).map(({ field, label, helper }) => (
                <div className="sf-row" key={field}>
                  <div className="sf-row-header">
                    <span className="sf-label">{label}</span>
                    <span className="sf-score">{values[field]}/10</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    step={1}
                    value={values[field]}
                    onChange={(e) => handleSliderChange(field, Number(e.target.value))}
                    className="sf-slider"
                  />
                  <p className="sf-helper">{helper}</p>
                </div>
              ))}
            </section>

            {/* Overall Rating */}
            <section className="sf-card">
              <h2 className="sf-section-title">Overall Rating</h2>
              <p className="sf-section-subtitle">Give this lesson an overall rating</p>
              <div className="sf-stars-row">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`sf-star ${star <= values.overallRating ? "sf-star-active" : ""}`}
                    onClick={() => handleStarClick(star)}
                    aria-label={`Rate ${star} stars`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </section>

            {/* Comments */}
            <section className="sf-card">
              <h2 className="sf-section-title">Additional Comments</h2>
              <p className="sf-section-subtitle">
                Share any additional thoughts or suggestions (optional)
              </p>
              <textarea
                className="sf-textarea"
                placeholder="What did you like? What could be improved? Any suggestions?"
                rows={4}
                value={values.comments}
                onChange={handleCommentsChange}
              />
            </section>

            <div className="sf-actions">
              <button type="submit" className="sf-submit-btn" disabled={submitting}>
                {submitting
                  ? (isEditing ? "Updating…" : "Submitting…")
                  : (isEditing ? "Update Feedback" : "Submit Feedback")}
              </button>
              <button type="button" className="sf-cancel-btn" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default FeedbackFormPage;
