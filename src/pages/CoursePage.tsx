import React from "react";
import "./CoursePage.css";
import Navbar from "../Navbar";
import LessonCard from "../components/LessonCard";

interface lessonInfo {
  name: string;
  lessonNum: number;
  length: number;
  feedback: boolean;
  watched:boolean;
}


const lessons: lessonInfo[] = [
  {
    name: "Course Introduction and Syllabus Overview",
    lessonNum: 1,
    length: 45,
    feedback: true,
    watched: true
  },
  {
    name: "What is Computer Science?",
    lessonNum: 2,
    length: 60,
    feedback: true,
    watched: true
  },
];


const CoursePage: React.FC = () => {
  return (
    <>
      <Navbar />
      <div className="course-page-root">
        <div className="top-section">
            <div className="key-teacher">
                <div className="course-label">
                    <p>CS 101</p>
                </div>
                <p id="professor">Dr. Sarah Johnson</p>
            </div>
            <p id="course-title">Introduction to Computer Science</p>
            <p id="select-lesson">Select a lesson to provide feedback</p>
        </div>
        <div className="lesson-section">
            <ul className="lesson-list">
                {lessons.map((lesson) => (
                <li key={lesson.lessonNum}>
                  <LessonCard
                    name={lesson.name}
                    lessonNum={lesson.lessonNum}
                    length={lesson.length}
                    feedback={lesson.feedback}
                    watched={lesson.watched}
                  ></LessonCard>
                </li>
              ))}
            </ul>

        </div>

      </div>
    </>
  );
};

export default CoursePage;
