import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import FeedbackFormPage from "./FeedbackFormPage.tsx";
import ProfessorDashboardPage from "./ProfessorDashboardPage.tsx";
import ViewFeedbackPage from "./ViewFeedbackPage.tsx";
import { AuthProvider, useAuth } from "./AuthContext";
import CourseListPage from "./pages/CourseListPage.tsx";
import CoursePage from "./pages/CoursePage.tsx";
import LessonFeedbackPage from "./LessonFeedbackPage.tsx";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { token } = useAuth();
  if (!token) return <Navigate to="/" replace />;
  return <>{children}</>;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<App />} />

          <Route path="/course-list" element={
            <ProtectedRoute><CourseListPage /></ProtectedRoute>
          } />
          <Route path="/course/:courseId" element={
            <ProtectedRoute><CoursePage /></ProtectedRoute>
          } />
          <Route path="/feedback/:courseId/:lessonId" element={
            <ProtectedRoute><FeedbackFormPage /></ProtectedRoute>
          } />
          <Route path="/professor" element={
            <ProtectedRoute><ProfessorDashboardPage /></ProtectedRoute>
          } />
          <Route path="/view-feedback/:courseId" element={
            <ProtectedRoute><ViewFeedbackPage /></ProtectedRoute>
          } />
          <Route path="/lesson-feedback/:lessonId" element={
            <ProtectedRoute><LessonFeedbackPage /></ProtectedRoute>
          } />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
