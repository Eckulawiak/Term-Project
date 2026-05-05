import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import "./ProfessorDashboardPage.css";
import { useAuth } from "./AuthContext";
import client from "./api/client";

interface CourseStats {
  _id: string;
  courseCode: string;
  courseName: string;
  enrollmentCount: number;
  lessonCount: number;
  feedbackCount: number;
  avgOverallRating: number;
}

const ProfessorDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [courses, setCourses] = useState<CourseStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;

    client
      .get(`/courses/professors/${user._id}`)
      .then((res) => setCourses(res.data))
      .catch(() => setError("Failed to load dashboard data."))
      .finally(() => setLoading(false));
  }, [user]);

  const totalStudents = courses.reduce((sum, c) => sum + c.enrollmentCount, 0);
  const totalFeedback = courses.reduce((sum, c) => sum + c.feedbackCount, 0);
  const avgRating =
    courses.length === 0
      ? 0
      : Number(
          (
            courses.reduce((sum, c) => sum + c.avgOverallRating, 0) / courses.length
          ).toFixed(1)
        );

  return (
    <>
      <Navbar />
      <div className="professor-dashboard-root">
        <div className="professor-dashboard-inner">

          {/* Overview */}
          <section className="professor-card professor-overview">
            <h2 className="professor-section-title">My Courses</h2>
            <p className="professor-section-subtitle">
              View student feedback and course analytics
            </p>

            {loading && <p>Loading…</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}

            {!loading && !error && (
              <div className="professor-metrics">
                <div className="professor-metric">
                  <div className="professor-label">Total Students</div>
                  <div className="professor-value">{totalStudents}</div>
                </div>
                <div className="professor-metric">
                  <div className="professor-label">Feedback Received</div>
                  <div className="professor-value">{totalFeedback}</div>
                </div>
                <div className="professor-metric">
                  <div className="professor-label">Average Rating</div>
                  <div className="professor-value">{avgRating} / 5.0</div>
                </div>
              </div>
            )}
          </section>

          {/* One card per course */}
          {courses.map((course) => {
            const responseRate =
              course.enrollmentCount === 0 || course.lessonCount === 0
                ? 0
                : Math.round(
                    (course.feedbackCount /
                      (course.enrollmentCount * course.lessonCount)) *
                      100
                  );

            return (
              <section key={course._id} className="professor-card professor-course">
                <div className="professor-course-header">
                  <h3 className="professor-section-title">{course.courseCode}</h3>
                  <p className="professor-section-subtitle">
                    {course.enrollmentCount} students • {course.lessonCount} lessons
                  </p>
                  <p className="professor-course-desc">{course.courseName}</p>
                </div>

                <div className="professor-course-stats">
                  <div>
                    <div className="professor-label">Total Feedback</div>
                    <div className="professor-value">{course.feedbackCount}</div>
                  </div>
                  <div>
                    <div className="professor-label">Avg Rating</div>
                    <div className="professor-value">{course.avgOverallRating}</div>
                  </div>
                  <div>
                    <div className="professor-label">Response Rate</div>
                    <div className="professor-value">{responseRate}%</div>
                  </div>
                </div>

                <div className="professor-actions">
                  <button
                    className="professor-view-btn"
                    onClick={() => navigate(`/view-feedback/${course._id}`)}
                  >
                    View Feedback
                  </button>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default ProfessorDashboardPage;
