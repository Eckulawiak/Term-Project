import React, { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginModal.css";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPassword: string;
  dummyPassword: string;
  onRequirePasswordChange: () => void;
  onForgotPassword: () => void;
}

// Hard-coded users for now
const USERS = [
  {
    email: "student@quinnipiac.edu",
    role: "student" as const,
  },
  {
    email: "professor@quinnipiac.edu",
    role: "professor" as const,
  },
];

const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  currentPassword,
  dummyPassword,
  onRequirePasswordChange,
  onForgotPassword,
}) => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedEmail = email.trim().toLowerCase();
    const user = USERS.find((u) => u.email.toLowerCase() === trimmedEmail);

    // Check user exists
    if (!user) {
      setError("Invalid email or password.");
      return;
    }

    // Check password matches current stored password
    if (password !== currentPassword) {
      setError("Invalid email or password.");
      return;
    }

    // If they used the dummy password force password change
    if (password === dummyPassword) {
      onRequirePasswordChange();
      return;
    }

    // Otherwise normal login navigate to their page
    if (user.role === "student") {
      navigate("/student"); //replace with student dashboard route
    } else if (user.role === "professor") {
      navigate("/professor"); //replace with professor dashboard route
    }

    // Clear fields and close modal
    setEmail("");
    setPassword("");
    onClose();
  };

  return (
    <div className="login-modal-overlay" aria-modal="true" role="dialog">
      <div className="login-modal-backdrop" onClick={onClose} />

      <div className="login-modal-card">
        <button
          className="login-modal-close"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>

        <div className="login-icon-circle">
          <span role="img" aria-label="graduation cap">
            🎓
          </span>
        </div>

        <h1 className="login-title">Quinnipiac Course Feedback Logger</h1>
        <p className="login-subtitle">Sign in to your account to continue</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-field">
            <label htmlFor="email" className="login-label">
              Email
            </label>
            <input
              id="email"
              type="email"
              className="login-input"
              placeholder="FirstLastName@quinnipiac.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="password" className="login-label">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="login-input"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="login-error">{error}</p>}

          <div className="login-extra-row">
            <button
              type="button"
              className="login-link-button"
              onClick={onForgotPassword}
            >
              Forgot password?
            </button>
          </div>

          <button type="submit" className="login-submit">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
