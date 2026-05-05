import React from "react";
import "./LessonCard.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle, faCircle } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

interface LessonCardProps {
  courseId: string;
  lessonId: string;
  name: string;
  lessonNum: number;
  isAvailable: boolean;
  hasFeedback: boolean;
}

const LessonCard: React.FC<LessonCardProps> = ({
  courseId,
  lessonId,
  name,
  lessonNum,
  isAvailable,
  hasFeedback,
}) => {
  const content = (
    <div className="lesson-card-root">
      <div className="inner-container">
        <div className="lesson-watched-container">
          <FontAwesomeIcon
            icon={hasFeedback ? faCheckCircle : faCircle}
            style={{ color: hasFeedback ? "green" : "#9ca3af", fontSize: "32px" }}
          />
        </div>
        <div className="lesson-info-section">
          <div className="top-section">
            <p id="lesson-number">Lesson {lessonNum}</p>
            {hasFeedback && isAvailable && (
              <div className="feedback-label feedback-label--open">
                <p>Edit Feedback</p>
              </div>
            )}
            {hasFeedback && !isAvailable && (
              <div className="feedback-label">
                <p>Feedback Given</p>
              </div>
            )}
            {isAvailable && !hasFeedback && (
              <div className="feedback-label feedback-label--open">
                <p>Give Feedback</p>
              </div>
            )}
          </div>
          <div className="bottom-section">
            <p id="lesson-name">{name}</p>
          </div>
        </div>
      </div>
    </div>
  );

  if (!isAvailable) {
    return <div style={{ opacity: 0.5, cursor: "default" }}>{content}</div>;
  }

  return (
    <Link
      to={`/feedback/${courseId}/${lessonId}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      {content}
    </Link>
  );
};

export default LessonCard;
