import React, { useState } from "react";
import "./LandingPage.css";
import LoginModal from "./LoginModal";
import ChangePasswordModal from "./ChangePasswordModal";

const DUMMY_PASSWORD = "qufeedback123";

const App: React.FC = () => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isChangeOpen, setIsChangeOpen] = useState(false);

  // Single shared password for both users for now
  const [currentPassword, setCurrentPassword] = useState(DUMMY_PASSWORD);

  return (
    <div className="landing-root">
      {/* Hero (visual only) */}
      <header className="hero-section"></header>

      {/* Main content */}
      <main className="landing-content">
        <h1 className="page-title">
          Welcome to the Quinnipiac Course Feedback Logger
        </h1>

        <section className="intro-section">
          <h2 className="intro-heading">
            Make It Easy for Students to Share Course Feedback
          </h2>
          <p className="intro-subtitle">
            The Course Feedback Logger gives students a quick, anonymous way to
            respond to each lesson while professors receive organized insights
            they can use to improve clarity, pacing, and engagement.
          </p>

          <div className="button-row">
            <button
              className="primary-button"
              onClick={() => setIsLoginOpen(true)}
            >
              Log In
            </button>
          </div>
        </section>
      </main>

      {/* Login modal */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        currentPassword={currentPassword}
        dummyPassword={DUMMY_PASSWORD}
        onRequirePasswordChange={() => {
          // First-time login with dummy password → open change-password modal
          setIsLoginOpen(false);
          setIsChangeOpen(true);
        }}
        onForgotPassword={() => {
          // Clicking "Forgot password?" also opens change-password modal
          setIsLoginOpen(false);
          setIsChangeOpen(true);
        }}
      />

      {/* Change password modal */}
      <ChangePasswordModal
        isOpen={isChangeOpen}
        onClose={() => setIsChangeOpen(false)}
        currentPassword={currentPassword}
        onPasswordUpdate={(newPassword) => {
          setCurrentPassword(newPassword);
        }}
      />
    </div>
  );
};

export default App;
