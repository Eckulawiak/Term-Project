import React, { useEffect, useState } from "react";
import "./Navbar.css";
import EditProfileModal, { type EditProfileData } from "./EditProfileModal";
import ChangePasswordModal from "./ChangePasswordModal";
import LogoutModal from "./LogoutModal";
import { useAuth } from "./AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar: React.FC = () => {
  const {
    profile,
    currentPassword,
    mustChangePassword,
    updateProfile,
    updatePassword,
    updateLoginEmail,
    setMustChangePassword,
    logout,
  } = useAuth();

  const navigate = useNavigate();

  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // Auto-open change password when required
  useEffect(() => {
    if (mustChangePassword) {
      setShowChangePassword(true);
    }
  }, [mustChangePassword]);

  const handleEditProfileClick = () => setShowEditProfile(true);

  const handleLogoutClick = () => {
    // Don't immediately navigate; show the logout modal instead
    setShowLogoutModal(true);
  };

  const handleSaveProfile = (data: EditProfileData) => {
    // Update the active user's profile
    updateProfile(data);

    // Make sure the login email for that role matches the new email
    updateLoginEmail(data.role, data.email);
  };

  const handleChangePasswordFromProfile = () => {
    setShowEditProfile(false);
    setShowChangePassword(true);
  };

  const handlePasswordUpdate = (newPassword: string) => {
    updatePassword(newPassword);
    setMustChangePassword(false);
  };

  const handleLoginAgain = () => {
    logout();
    setShowLogoutModal(false);
    navigate("/"); // back to landing page
  };

  const handleCloseTab = () => {
    logout();
    setShowLogoutModal(false);

    //closes modal
    window.close();
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-left">
          <div className="navbar-logo">Q</div>
          <span className="navbar-title">
            Quinnipiac Course Feedback Logger
          </span>
        </div>

        <div className="navbar-right">
          <button className="navbar-btn" onClick={handleEditProfileClick}>
            Edit Profile
          </button>
          <button className="navbar-btn logout" onClick={handleLogoutClick}>
            Log Out
          </button>
        </div>
      </nav>

      <EditProfileModal
        isOpen={showEditProfile}
        onClose={() => setShowEditProfile(false)}
        fullName={profile.fullName}
        email={profile.email}
        role={profile.role}
        major={profile.major}
        department={profile.department}
        onSave={handleSaveProfile}
        onChangePassword={handleChangePasswordFromProfile}
      />

      <ChangePasswordModal
        isOpen={showChangePassword}
        onClose={() => setShowChangePassword(false)}
        currentPassword={currentPassword}
        onPasswordUpdate={handlePasswordUpdate}
      />

      <LogoutModal
        isOpen={showLogoutModal}
        onLoginAgain={handleLoginAgain}
        onCloseTab={handleCloseTab}
      />
    </>
  );
};

export default Navbar;
