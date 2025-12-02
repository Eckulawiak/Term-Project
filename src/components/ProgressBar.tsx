import React from "react";
import "./ProgressBar.css"; // Import your CSS for styling

interface ProgressBarProps {
  progress: number; // Value between 0 and 100
  label?: string; // Optional label to display
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress, label }) => {
  // Ensure progress stays within 0-100 range
  const clampedProgress = Math.max(0, Math.min(100, progress));

  return (
    <div className="progress-bar-container">
      <div className="progress-top-section">
        {label && <span className="progress-bar-label">{label}</span>}
        <p id="progress">{clampedProgress}%</p>
      </div>
      <div className="progress-bar-track">
        <div
          className="progress-bar-fill"
          style={{ width: `${clampedProgress}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;
