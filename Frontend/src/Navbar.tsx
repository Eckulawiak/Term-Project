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
    role,
    mustChangePassword,
    setMustChangePassword,
    changePassword,
    updateProfile,
    logout,
  } = useAuth();

  const navigate = useNavigate();

  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    if (mustChangePassword) {
      setShowChangePassword(true);
    }
  }, [mustChangePassword]);

  const dashboardPath = role === "professor" ? "/professor" : "/course-list";

  const handleEditProfileClick = () => setShowEditProfile(true);
  const handleLogoutClick = () => setShowLogoutModal(true);

  const handleSaveProfile = (data: EditProfileData) => {
    const [firstName, ...rest] = data.fullName.trim().split(" ");
    const lastName = rest.join(" ") || firstName;
    updateProfile({
      firstName,
      lastName,
      quEmail: data.email,
      major: data.major,
      department: data.department,
    });
  };

  const handleChangePasswordFromProfile = () => {
    setShowEditProfile(false);
    setShowChangePassword(true);
  };

  const handlePasswordUpdate = async (currentPass: string, newPass: string) => {
    await changePassword(currentPass, newPass);
    setMustChangePassword(false);
  };

  const handleLoginAgain = () => {
    logout();
    setShowLogoutModal(false);
    navigate("/");
  };

  const handleCloseTab = () => {
    logout();
    setShowLogoutModal(false);
    window.close();
  };

  return (
    <>
      <nav className="navbar">
        <button className="navbar-brand" onClick={() => navigate(dashboardPath)}>
          <div className="navbar-logo">Q</div>
          <span className="navbar-title">Quinnipiac Course Feedback Logger</span>
        </button>

        <div className="navbar-right">
          <button className="navbar-btn" onClick={() => navigate(dashboardPath)}>
            Dashboard
          </button>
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
