import React, { useState } from "react";
import type { FormEvent } from "react";
import "./EditProfileModal.css";
import type { UserRole } from "./AuthContext";

export interface EditProfileData {
  fullName: string;
  email: string;
  role: UserRole;
  major?: string;
  department?: string;
}

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;

  fullName: string;
  email: string;
  role: UserRole;
  major?: string;
  department?: string;

  onSave: (data: EditProfileData) => void;
  onChangePassword: () => void;
}

const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  onClose,
  fullName,
  email,
  role,
  major,
  department,
  onSave,
  onChangePassword,
}) => {
  const [nameValue, setNameValue] = useState(fullName);
  const [emailValue, setEmailValue] = useState(email);
  const [majorValue, setMajorValue] = useState(major ?? "");
  const [deptValue, setDeptValue] = useState(department ?? "");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!nameValue.trim()) {
      setError("Full name is required.");
      return;
    }
    if (!emailValue.trim() || !emailValue.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    onSave({
      fullName: nameValue.trim(),
      email: emailValue.trim(),
      role,
      major: role === "student" ? majorValue.trim() : undefined,
      department: role === "professor" ? deptValue.trim() : undefined,
    });

    onClose();
  };

  const isStudent = role === "student";

  return (
    <div className="ep-overlay">
      <div className="ep-backdrop" onClick={onClose} />

      <div className="ep-card">
        <button className="ep-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <div className="ep-header">
          <div className="ep-avatar">
            <span role="img" aria-label="profile">
              👤
            </span>
          </div>
          <div>
            <h2 className="ep-title">Edit Profile</h2>
            <p className="ep-subtitle">
              Update your personal information and preferences
            </p>
          </div>
        </div>

        <form className="ep-form" onSubmit={handleSubmit}>
          <div className="ep-field">
            <label className="ep-label">Full Name</label>
            <input
              type="text"
              className="ep-input"
              value={nameValue}
              onChange={(e) => setNameValue(e.target.value)}
            />
          </div>

          <div className="ep-field">
            <label className="ep-label">Email Address</label>
            <input
              type="email"
              className="ep-input"
              value={emailValue}
              onChange={(e) => setEmailValue(e.target.value)}
              placeholder="first.last@quinnipiac.edu"
            />
            <p className="ep-helper">
              This email will be used when you sign in.
            </p>
          </div>

          <hr className="ep-divider" />

          <div className="ep-field">
            <label className="ep-label">Role</label>
            <div className="ep-role-pill">
              {isStudent ? "Student" : "Professor"}
            </div>
          </div>

          <div className="ep-field">
            <label className="ep-label">
              {isStudent ? "Major" : "Department"}
            </label>
            <input
              type="text"
              className="ep-input"
              value={isStudent ? majorValue : deptValue}
              onChange={(e) =>
                isStudent
                  ? setMajorValue(e.target.value)
                  : setDeptValue(e.target.value)
              }
              placeholder={
                isStudent
                  ? "e.g., Software Engineering"
                  : "e.g., Computer Science"
              }
            />
          </div>

          {error && <p className="ep-error">{error}</p>}

          <div className="ep-actions-top">
            <button
              type="button"
              className="ep-change-password"
              onClick={onChangePassword}
            >
              Change Password
            </button>
          </div>

          <button type="submit" className="ep-save">
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProfileModal;
