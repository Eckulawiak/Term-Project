import React, { useState } from "react";
import type { FormEvent } from "react";
import "./ChangePasswordModal.css";

interface ChangePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPasswordUpdate: (currentPassword: string, newPassword: string) => Promise<void>;
}

const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({
  isOpen,
  onClose,
  onPasswordUpdate,
}) => {
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const validatePassword = () => {
    return (
      newPass.length >= 8 &&
      /[A-Z]/.test(newPass) &&
      /[a-z]/.test(newPass) &&
      /\d/.test(newPass) &&
      /[^A-Za-z0-9]/.test(newPass)
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!validatePassword()) {
      setError("New password does not meet the requirements.");
      return;
    }

    if (newPass !== confirmPass) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      await onPasswordUpdate(oldPass, newPass);
      setOldPass("");
      setNewPass("");
      setConfirmPass("");
      onClose();
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { error?: string } } })?.response?.data?.error ??
        "Failed to update password.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cp-overlay">
      <div className="cp-backdrop" onClick={onClose} />

      <div className="cp-card">
        <button className="cp-close" onClick={onClose}>
          ×
        </button>

        <h2 className="cp-title">Change Password</h2>
        <p className="cp-subtitle">
          Update your password to keep your account secure
        </p>

        <form className="cp-form" onSubmit={handleSubmit}>
          <div className="cp-field">
            <label>Current Password</label>
            <input
              type="password"
              value={oldPass}
              onChange={(e) => setOldPass(e.target.value)}
              placeholder="Enter current password"
              required
            />
          </div>

          <hr className="cp-divider" />

          <div className="cp-field">
            <label>New Password</label>
            <input
              type="password"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              placeholder="Enter new password"
              required
            />
          </div>

          <div className="cp-field">
            <label>Confirm New Password</label>
            <input
              type="password"
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              placeholder="Re-enter new password"
              required
            />
          </div>

          {error && <p className="cp-error">{error}</p>}

          <div className="cp-requirements">
            <p>Password requirements:</p>
            <ul>
              <li>At least 8 characters long</li>
              <li>Include uppercase and lowercase letters</li>
              <li>Include at least one number</li>
              <li>Include at least one special character</li>
            </ul>
          </div>

          <button type="submit" className="cp-submit" disabled={loading}>
            {loading ? "Updating…" : "Update Password"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChangePasswordModal;
