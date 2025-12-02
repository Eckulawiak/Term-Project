import React from "react";
import "./CourseListPage.css";
import CourseCard from "../components/CourseCard";
import Navbar from "../Navbar";

interface courseInfo {
  name: string;
  key: string;
  professor: string;
  students: number;
  progress: number;
  lessons: number;
}

const courses: courseInfo[] = [
  {
    name: "Introduction to Computer Science",
    key: "CS 101",
    professor: "Dr. Sarah Johnson",
    students: 98,
    progress: 75,
    lessons: 24,
  },
  {
    name: "Data Structures and Algorithms",
    key: "CS 201",
    professor: "Prof. Michael Chen",
    students: 118,
    progress: 55,
    lessons: 20,
  },
];

const CourseListPage: React.FC = () => {
  return (
    <>
    <Navbar />
      <div className="courses-page">
        {/* Top Section */}
        <main className="content-container">
          <div className="top-section">
            <h2>My Courses</h2>
            <p>Select a course to view lessons and provide feedback</p>
          </div>
          <div className="courses-section">
            <ul className="course-list">
              {courses.map((course) => (
                <li key={course.key}>
                  <CourseCard
                    name={course.name}
                    key={course.key}
                    professor={course.professor}
                    students={course.students}
                    progress={course.progress}
                    lessons={course.lessons}
                  ></CourseCard>
                </li>
              ))}
            </ul>
          </div>
        </main>
      </div>
     </>
  );
};

export default CourseListPage;
