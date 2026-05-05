import React, { useEffect, useState } from "react";
import "./CourseListPage.css";
import CourseCard from "../components/CourseCard";
import Navbar from "../Navbar";
import { useAuth } from "../AuthContext";
import client from "../api/client";

interface EnrolledCourse {
  courseId: string;
  name: string;
  courseKey: string;
  professor: string;
  students: number;
  lessons: number;
}

const CourseListPage: React.FC = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState<EnrolledCourse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;

    const fetchCourses = async () => {
      try {
        const enrollRes = await client.get(`/users/${user._id}/enrollments`);
        const enrollments = enrollRes.data;

        const courseList: EnrolledCourse[] = await Promise.all(
          enrollments.map(async (enrollment: {
            courseId: {
              _id: string;
              courseCode: string;
              courseName: string;
              professorId: { firstName: string; lastName: string };
            };
          }) => {
            const course = enrollment.courseId;
            const [enrollCountRes, lessonCountRes] = await Promise.all([
              client.get(`/courses/${course._id}/enrollments`),
              client.get(`/courses/${course._id}/lessons`),
            ]);
            return {
              courseId: course._id,
              name: course.courseName,
              courseKey: course.courseCode,
              professor: `${course.professorId.firstName} ${course.professorId.lastName}`,
              students: enrollCountRes.data.length,
              lessons: lessonCountRes.data.length,
            };
          })
        );

        setCourses(courseList);
      } catch {
        setError("Failed to load courses.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [user]);

  return (
    <>
      <Navbar />
      <div className="courses-page">
        <main className="content-container">
          <div className="top-section">
            <h2>My Courses</h2>
            <p>Select a course to view lessons and provide feedback</p>
          </div>

          {loading && <p style={{ padding: "1rem" }}>Loading courses…</p>}
          {error && <p style={{ padding: "1rem", color: "red" }}>{error}</p>}

          {!loading && !error && courses.length === 0 && (
            <p style={{ padding: "1rem" }}>You are not enrolled in any courses.</p>
          )}

          <div className="courses-section">
            <ul className="course-list">
              {courses.map((course) => (
                <li key={course.courseId}>
                  <CourseCard
                    courseId={course.courseId}
                    name={course.name}
                    courseKey={course.courseKey}
                    professor={course.professor}
                    students={course.students}
                    progress={0}
                    lessons={course.lessons}
                  />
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
