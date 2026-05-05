import React, { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginModal.css";
import { useAuth } from "./AuthContext";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email.trim(), password);
      // role is set by login — read from the context after login resolves
      // navigate based on stored role in localStorage since state update is async
      const storedRole = localStorage.getItem("role");
      navigate(storedRole === "professor" ? "/professor" : "/course-list");
      setEmail("");
      setPassword("");
      onClose();
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { error?: string } } })?.response?.data?.error ??
        "Login failed. Please check your credentials.";
      setError(msg);
    } finally {
      setLoading(false);
    }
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

        <div style={{ background: "#f0f9ff", border: "1px solid #bae6fd", borderRadius: "8px", padding: "0.6rem 0.9rem", fontSize: "0.82rem", color: "#0369a1", marginBottom: "0.5rem" }}>
          <strong>Demo password:</strong> qufeedback123
        </div>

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

          <button type="submit" className="login-submit" disabled={loading}>
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
