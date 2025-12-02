import React from "react";
import "./LogoutModal.css";

interface LogoutModalProps {
  isOpen: boolean;
  onLoginAgain: () => void;
  onCloseTab: () => void;
}

const LogoutModal: React.FC<LogoutModalProps> = ({
  isOpen,
  onLoginAgain,
  onCloseTab,
}) => {
  if (!isOpen) return null;

  return (
    <div className="lo-overlay">
      <div className="lo-backdrop" />

      <div className="lo-card">
        <div className="lo-icon-circle">
          <span className="lo-icon-arrow">↻</span>
        </div>

        <h2 className="lo-title">Log Out</h2>
        <p className="lo-subtitle">
          Are you sure you want to log out and end your session?
        </p>

        <button className="lo-primary-btn" onClick={onLoginAgain}>
          Log Out
        </button>

        <button className="lo-secondary-btn" onClick={onCloseTab}>
          Close
        </button>
      </div>
    </div>
  );
};

export default LogoutModal;
