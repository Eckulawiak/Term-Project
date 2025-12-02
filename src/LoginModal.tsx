import React, { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginModal.css";
import { useAuth, type UserRole } from "./AuthContext";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const {
    dummyPassword,
    studentLoginEmail,
    professorLoginEmail,
    studentPassword,
    professorPassword,
    setActiveRole,
    setMustChangePassword,
  } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedEmail = email.trim().toLowerCase();

    let role: UserRole | null = null;
    let correctPassword = "";

    if (trimmedEmail === studentLoginEmail.toLowerCase()) {
      role = "student";
      correctPassword = studentPassword;
    } else if (trimmedEmail === professorLoginEmail.toLowerCase()) {
      role = "professor";
      correctPassword = professorPassword;
    }

    if (!role || password !== correctPassword) {
      setError("Invalid email or password.");
      return;
    }

    setActiveRole(role);

    if (password === dummyPassword) {
      setMustChangePassword(true);
    }

    navigate(role === "student" ? "/student" : "/professor");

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
            <button type="button" className="login-link-button">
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
