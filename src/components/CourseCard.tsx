import React from "react";
import "./CourseCard.css";

interface courseInfo {
  name: string;
  key: string;
  professor: string;
  students: number;
  progress: number;
  lessons: number;
}

/*{name, key, professor, students, progress, lessons}   <courseInfo> */

const CourseCard: React.FC = () => {
  return (
    <div className="card-container">
      <div className="inner-container">
        <div className="top-section">
          <div className="course-label">
            <p>CS 101</p>
          </div>
          <button id="button" onClick={() => alert("Button clicked!")}>
            <span>&#8250; </span>
          </button>
        </div>
        <div className="middle-section">
          <p id="class-name">Introduction to Computer Science</p>
          <p id="prof-name">Dr. Sarah Johnson</p>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
