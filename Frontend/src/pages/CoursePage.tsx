import React, { useEffect, useState } from "react";
import "./CoursePage.css";
import Navbar from "../Navbar";
import LessonCard from "../components/LessonCard";
import { useParams } from "react-router-dom";
import { useAuth } from "../AuthContext";
import client from "../api/client";

interface Lesson {
  _id: string;
  lessonNumber: number;
  title: string;
  isAvailableForFeedback: boolean;
}

interface CourseInfo {
  courseCode: string;
  courseName: string;
  professorId: { firstName: string; lastName: string };
}

const CoursePage: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const { user } = useAuth();

  const [course, setCourse] = useState<CourseInfo | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [submittedLessonIds, setSubmittedLessonIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!courseId || !user) return;

    const fetchData = async () => {
      try {
        const [courseRes, lessonsRes] = await Promise.all([
          client.get(`/courses/${courseId}`),
          client.get(`/courses/${courseId}/lessons`),
        ]);

        setCourse(courseRes.data);
        setLessons(lessonsRes.data);

        // Find which lessons this student already submitted feedback for
        const availableLessons: Lesson[] = lessonsRes.data.filter(
          (l: Lesson) => l.isAvailableForFeedback
        );

        const feedbackChecks = await Promise.all(
          availableLessons.map((lesson) =>
            client
              .get(`/lessons/${lesson._id}/feedback`)
              .then((res) => ({ lessonId: lesson._id, entries: res.data }))
          )
        );

        const submitted = new Set<string>();
        feedbackChecks.forEach(({ lessonId, entries }) => {
          const alreadySubmitted = entries.some(
            (f: { studentId: { _id: string } | string }) => {
              const id =
                typeof f.studentId === "object" ? f.studentId._id : f.studentId;
              return id === user._id;
            }
          );
          if (alreadySubmitted) submitted.add(lessonId);
        });

        setSubmittedLessonIds(submitted);
      } catch {
        setError("Failed to load course data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [courseId, user]);

  const professorName = course?.professorId
    ? `${course.professorId.firstName} ${course.professorId.lastName}`
    : "";

  return (
    <>
      <Navbar />
      <div className="course-page-root">
        <div className="top-section">
          <div className="key-teacher">
            <div className="course-label">
              <p>{course?.courseCode ?? "…"}</p>
            </div>
            <p id="professor">{professorName}</p>
          </div>
          <p id="course-title">{course?.courseName ?? "Loading…"}</p>
          <p id="select-lesson">Select a lesson to provide feedback</p>
        </div>

        {loading && <p style={{ padding: "1rem" }}>Loading lessons…</p>}
        {error && <p style={{ padding: "1rem", color: "red" }}>{error}</p>}

        <div className="lesson-section">
          <ul className="lesson-list">
            {lessons.map((lesson) => (
              <li key={lesson._id}>
                <LessonCard
                  courseId={courseId!}
                  lessonId={lesson._id}
                  name={lesson.title}
                  lessonNum={lesson.lessonNumber}
                  isAvailable={lesson.isAvailableForFeedback}
                  hasFeedback={submittedLessonIds.has(lesson._id)}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default CoursePage;
