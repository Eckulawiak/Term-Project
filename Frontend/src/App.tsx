import React, { useState } from "react";
import "./LandingPage.css";
import LoginModal from "./LoginModal";

const App: React.FC = () => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <>
      <div className="landing-root">
        {/* Hero */}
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
              The Course Feedback Logger gives students a quick, anonymous way
              to respond to each lesson while professors receive organized
              insights they can use to improve clarity, pacing, and engagement.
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
      </div>

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </>
  );
};

export default App;
