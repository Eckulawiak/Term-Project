import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import FeedbackFormPage from "./FeedbackFormPage.tsx";
import ProfessorDashboardPage from "./ProfessorDashboardPage.tsx";
import ViewFeedbackPage from "./ViewFeedbackPage.tsx";
import { AuthProvider } from "./AuthContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/feedback" element={<FeedbackFormPage />} />
          <Route path="/professor" element={<ProfessorDashboardPage />} />
          <Route path="/view-feedback" element={<ViewFeedbackPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
