import React from "react";
import "./LessonCard.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom"

interface lessonInfo {
  name: string;
  lessonNum: number;
  length: number;
  feedback: boolean;
  watched:boolean;
}


const LessonCard: React.FC<lessonInfo> = ({
  name,
  lessonNum,
  length,
  feedback,
  watched
}) => {
  return (
    <Link
      to={`/feedback`}
      style={{
        textDecoration: "none",
        color: "inherit",
      }}
    >
        <div className="lesson-card-root">
        <div className="inner-container">
            <div className="lesson-watched-container">
            <FontAwesomeIcon
                icon={faCheckCircle}
                style={{ color: "green", fontSize: "32px" }}
            />
            </div>
            <div className="lesson-info-section">
            <div className="top-section">
                <p id="lesson-number">Lesson {lessonNum}</p>
                <div className="feedback-label">
                <p>Feedback Given</p>
                </div>
            </div>
            <div className="bottom-section">
                <p id="lesson-name">{name}</p>
                <p id="lesson-length">{length}min</p>
            </div>
            </div>
        </div>
        </div>
    </Link>
  );
};

export default LessonCard;
