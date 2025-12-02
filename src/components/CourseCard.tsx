import React from "react";
import "./CourseCard.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserGroup } from "@fortawesome/free-solid-svg-icons";
import { faClock } from "@fortawesome/free-solid-svg-icons";
import ProgressBar from "./ProgressBar.tsx";
import { useNavigate } from "react-router-dom";

interface courseInfo {
  name: string;
  courseKey: string;
  professor: string;
  students: number;
  progress: number;
  lessons: number;
}

const CourseCard: React.FC<courseInfo> = ({
  name,
  courseKey,
  professor,
  students,
  progress,
  lessons,
}) => {
  const navigate = useNavigate();
  return (
    <div className="card-container">
      <div className="inner-container">
        <div className="card-top-section">
          <div className="course-label">
            <p>{courseKey}</p>
          </div>
          <button id="course-button" onClick={() => navigate(`/course`)}>
            <span>&#8250; </span>
          </button>
        </div>
        <div className="middle-section">
          <p id="class-name">{name}</p>
          <p id="prof-name">{professor}</p>
        </div>
        <div className="bottom-section">
          <div className="students">
            <FontAwesomeIcon
              icon={faUserGroup}
              style={{ marginRight: "8px" }}
            />
            <span>{students} Students</span>
          </div>
          <div className="lessons">
            <FontAwesomeIcon icon={faClock} style={{ marginRight: "8px" }} />
            <span>{lessons} Lessons</span>
          </div>
        </div>
        <div className="progress-section">
          <ProgressBar progress={progress} label="Progress" />
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
