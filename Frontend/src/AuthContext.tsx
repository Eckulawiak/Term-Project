import React, {
  createContext,
  useContext,
  useState,
  useMemo,
  type ReactNode,
} from "react";
import client from "./api/client";

export type UserRole = "student" | "professor";

export interface UserProfile {
  fullName: string;
  email: string;
  role: UserRole;
  major?: string;
  department?: string;
}

interface BackendUser {
  _id: string;
  quEmail: string;
  firstName: string;
  lastName: string;
  firstLogin: boolean;
  major?: string;
  department?: string;
}

interface AuthContextValue {
  user: BackendUser | null;
  role: UserRole | null;
  token: string | null;
  mustChangePassword: boolean;
  profile: UserProfile;

  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>;
  updateProfile: (data: {
    firstName?: string;
    lastName?: string;
    quEmail?: string;
    major?: string;
    department?: string;
  }) => Promise<void>;
  setMustChangePassword: (v: boolean) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const loadFromStorage = () => {
  try {
    const token = localStorage.getItem("token");
    const userRaw = localStorage.getItem("user");
    const role = localStorage.getItem("role") as UserRole | null;
    const user: BackendUser | null = userRaw ? JSON.parse(userRaw) : null;
    return { token, user, role };
  } catch {
    return { token: null, user: null, role: null };
  }
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const stored = loadFromStorage();
  const [user, setUser] = useState<BackendUser | null>(stored.user);
  const [role, setRole] = useState<UserRole | null>(stored.role);
  const [token, setToken] = useState<string | null>(stored.token);
  const [mustChangePassword, setMustChangePassword] = useState(false);

  const profile = useMemo((): UserProfile => {
    if (!user || !role) return { fullName: "", email: "", role: "student" };
    return {
      fullName: `${user.firstName} ${user.lastName}`,
      email: user.quEmail,
      role,
      major: user.major,
      department: user.department,
    };
  }, [user, role]);

  const login = async (email: string, password: string) => {
    const res = await client.post("/users/login", { quEmail: email, password });
    const { token: newToken, role: newRole, user: newUser } = res.data;

    localStorage.setItem("token", newToken);
    localStorage.setItem("user", JSON.stringify(newUser));
    localStorage.setItem("role", newRole);

    setToken(newToken);
    setUser(newUser);
    setRole(newRole);

    if (newUser.firstLogin) {
      setMustChangePassword(true);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    setToken(null);
    setUser(null);
    setRole(null);
    setMustChangePassword(false);
  };

  const changePassword = async (currentPassword: string, newPassword: string) => {
    if (!user) throw new Error("Not logged in.");
    const res = await client.put(`/users/changePassword/${user._id}`, {
      currentPassword,
      password: newPassword,
    });
    const updatedUser = { ...user, firstLogin: false };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setMustChangePassword(false);
    return res.data;
  };

  const updateProfile = async (data: {
    firstName?: string;
    lastName?: string;
    quEmail?: string;
    major?: string;
    department?: string;
  }) => {
    if (!user) throw new Error("Not logged in.");
    const res = await client.put(`/users/${user._id}`, data);
    const updatedUser = { ...user, ...res.data.user };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  const value: AuthContextValue = {
    user,
    role,
    token,
    mustChangePassword,
    profile,
    login,
    logout,
    changePassword,
    updateProfile,
    setMustChangePassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
};
