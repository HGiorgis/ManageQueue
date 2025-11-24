import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { AuthUser } from "@/types";

interface AuthContextType {
  user: AuthUser | null;
  isSuperAdmin: boolean;
  login: (user: AuthUser) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    // Load from session storage
    const stored = sessionStorage.getItem("auth_user");
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  const login = (authUser: AuthUser) => {
    setUser(authUser);
    sessionStorage.setItem("auth_user", JSON.stringify(authUser));
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem("auth_user");
  };

  const isSuperAdmin = user?.role === "super-admin";

  return (
    <AuthContext.Provider value={{ user, isSuperAdmin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
