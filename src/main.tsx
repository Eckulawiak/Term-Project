import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import FeedbackFormPage from "./FeedbackFormPage.tsx";
import ProfessorDashboardPage from "./ProfessorDashboardPage.tsx";
import ViewFeedbackPage from "./ViewFeedbackPage.tsx";
import { AuthProvider } from "./AuthContext";
import CourseListPage from "./pages/CourseListPage.tsx";
import CoursePage from "./pages/CoursePage.tsx";
import LessonFeedbackPage from "./LessonFeedbackPage.tsx";
import LessonCard from "./components/LessonCard.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/feedback" element={<FeedbackFormPage />} />
          <Route path="/professor" element={<ProfessorDashboardPage />} />
          <Route path="/view-feedback" element={<ViewFeedbackPage />} />
          <Route path="/course-list" element={<CourseListPage />} />
          <Route path="/course" element={<CoursePage />} />
          <Route path="/lesson-feedback" element={<LessonFeedbackPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
