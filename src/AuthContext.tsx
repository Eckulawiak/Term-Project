import React, {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

export type UserRole = "student" | "professor";

export interface UserProfile {
  fullName: string;
  email: string;
  role: UserRole;
  major?: string;
  department?: string;
}

interface AuthContextValue {
  // Who is currently logged in
  activeRole: UserRole | null;
  profile: UserProfile; // active user's profile

  // Passwords
  currentPassword: string; // password for the active user
  dummyPassword: string;
  mustChangePassword: boolean;

  // Per-user login data
  studentLoginEmail: string;
  professorLoginEmail: string;
  studentPassword: string;
  professorPassword: string;

  // Actions
  setActiveRole: (role: UserRole) => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  updateLoginEmail: (role: UserRole, email: string) => void;
  updatePassword: (newPassword: string) => void; // updates password for active user
  setMustChangePassword: (required: boolean) => void;
  logout: () => void;
}

const DUMMY_PASSWORD = "qufeedback123";

// Initial per-role profiles
const initialStudentProfile: UserProfile = {
  fullName: "Student User",
  email: "student@quinnipiac.edu",
  role: "student",
  major: "Software Engineering",
};

const initialProfessorProfile: UserProfile = {
  fullName: "Professor User",
  email: "professor@quinnipiac.edu",
  role: "professor",
  department: "Computer Science",
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [activeRole, setActiveRole] = useState<UserRole | null>(null);

  const [studentProfile, setStudentProfile] = useState<UserProfile>(
    initialStudentProfile
  );
  const [professorProfile, setProfessorProfile] = useState<UserProfile>(
    initialProfessorProfile
  );

  const [studentLoginEmail, setStudentLoginEmail] = useState(
    initialStudentProfile.email
  );
  const [professorLoginEmail, setProfessorLoginEmail] = useState(
    initialProfessorProfile.email
  );

  // separate passwords per user
  const [studentPassword, setStudentPassword] =
    useState<string>(DUMMY_PASSWORD);
  const [professorPassword, setProfessorPassword] =
    useState<string>(DUMMY_PASSWORD);

  const [mustChangePassword, setMustChangePassword] = useState(false);

  // Active profile + password
  const profile =
    activeRole === "professor" ? professorProfile : studentProfile;

  const currentPassword =
    activeRole === "professor" ? professorPassword : studentPassword;

  const updateProfile = (data: Partial<UserProfile>) => {
    if (activeRole === "professor") {
      setProfessorProfile((prev) => ({
        ...prev,
        ...data,
        role: "professor",
      }));
    } else {
      setStudentProfile((prev) => ({
        ...prev,
        ...data,
        role: "student",
      }));
    }
  };

  const updateLoginEmail = (role: UserRole, email: string) => {
    const trimmed = email.trim();
    if (!trimmed) return;

    if (role === "student") {
      setStudentLoginEmail(trimmed);
      setStudentProfile((prev) => ({ ...prev, email: trimmed }));
    } else {
      setProfessorLoginEmail(trimmed);
      setProfessorProfile((prev) => ({ ...prev, email: trimmed }));
    }
  };

  // Update password for logged in user
  const updatePassword = (newPassword: string) => {
    if (activeRole === "professor") {
      setProfessorPassword(newPassword);
    } else {
      setStudentPassword(newPassword);
    }
  };

  const logout = () => {
    // keep profiles & passwords, just clear flags and active role
    setMustChangePassword(false);
    setActiveRole(null);
  };

  const value: AuthContextValue = {
    activeRole,
    profile,
    currentPassword,
    dummyPassword: DUMMY_PASSWORD,
    mustChangePassword,
    studentLoginEmail,
    professorLoginEmail,
    studentPassword,
    professorPassword,
    setActiveRole,
    updateProfile,
    updateLoginEmail,
    updatePassword,
    setMustChangePassword,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
};
