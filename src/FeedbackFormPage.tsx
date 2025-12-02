import React, { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import "./FeedbackFormPage.css";
import "./StudentFeedbackForm.css";
import Navbar from "./Navbar";

export interface FeedbackValues {
  clarity: number;
  engagement: number;
  pacing: number;
  relevance: number;
  overallRating: number; // 1–5 stars
  comments: string;
}

const FeedbackFormPage: React.FC = () => {
  const navigate = useNavigate();
  const [values, setValues] = useState<FeedbackValues>({
    clarity: 7,
    engagement: 8,
    pacing: 6,
    relevance: 9,
    overallRating: 4,
    comments: "",
  });

  const handleSliderChange = (field: keyof FeedbackValues, val: number) => {
    setValues((prev) => ({ ...prev, [field]: val }));
  };

  const handleStarClick = (rating: number) => {
    setValues((prev) => ({ ...prev, overallRating: rating }));
  };

  const handleCommentsChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValues((prev) => ({ ...prev, comments: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Submitted feedback:", values);
    // TODO: send to backend / supabase here
  };

  const handleCancel = () => {
    console.log("Feedback cancelled");
    navigate(-1);
  };

  return (
    <>
      <Navbar />
      <div className="feedback-page-root">
        <div className="feedback-page-inner">
          <form className="sf-form" onSubmit={handleSubmit}>
            {/* Content Quality */}
            <section className="sf-card">
              <h2 className="sf-section-title">Content Quality</h2>
              <p className="sf-section-subtitle">
                Rate different aspects of this lesson on a scale of 1–10
              </p>

              {/* Clarity */}
              <div className="sf-row">
                <div className="sf-row-header">
                  <span className="sf-label">Clarity</span>
                  <span className="sf-score">{values.clarity}/10</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={values.clarity}
                  onChange={(e) =>
                    handleSliderChange("clarity", Number(e.target.value))
                  }
                  className="sf-slider"
                />
                <p className="sf-helper">
                  How clear and understandable was the content?
                </p>
              </div>

              {/* Engagement */}
              <div className="sf-row">
                <div className="sf-row-header">
                  <span className="sf-label">Engagement</span>
                  <span className="sf-score">{values.engagement}/10</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={values.engagement}
                  onChange={(e) =>
                    handleSliderChange("engagement", Number(e.target.value))
                  }
                  className="sf-slider"
                />
                <p className="sf-helper">
                  How engaging and interesting was the lesson?
                </p>
              </div>

              {/* Pacing */}
              <div className="sf-row">
                <div className="sf-row-header">
                  <span className="sf-label">Pacing</span>
                  <span className="sf-score">{values.pacing}/10</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={values.pacing}
                  onChange={(e) =>
                    handleSliderChange("pacing", Number(e.target.value))
                  }
                  className="sf-slider"
                />
                <p className="sf-helper">
                  Was the pace appropriate for the content?
                </p>
              </div>

              {/* Relevance */}
              <div className="sf-row">
                <div className="sf-row-header">
                  <span className="sf-label">Relevance</span>
                  <span className="sf-score">{values.relevance}/10</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={values.relevance}
                  onChange={(e) =>
                    handleSliderChange("relevance", Number(e.target.value))
                  }
                  className="sf-slider"
                />
                <p className="sf-helper">
                  How relevant is this content to your learning goals?
                </p>
              </div>
            </section>

            {/* Overall Rating */}
            <section className="sf-card">
              <h2 className="sf-section-title">Overall Rating</h2>
              <p className="sf-section-subtitle">
                Give this lesson an overall rating
              </p>

              <div className="sf-stars-row">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`sf-star ${
                      star <= values.overallRating ? "sf-star-active" : ""
                    }`}
                    onClick={() => handleStarClick(star)}
                    aria-label={`Rate ${star} stars`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </section>

            {/* Additional Comments */}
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

            {/* Actions */}
            <div className="sf-actions">
              <button type="submit" className="sf-submit-btn">
                Submit Feedback
              </button>
              <button
                type="button"
                className="sf-cancel-btn"
                onClick={handleCancel}
              >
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
