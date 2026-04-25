import React, { createContext, useCallback, useContext, useState } from "react";

import { authAPI } from "@/services/api/auth";
import type { AppUser } from "@/types";

type AuthContextType = {
  currentUser: AppUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; user: AppUser | null }>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<AppUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (email: string, password: string) => {
    try {
      setIsLoading(true);
      const result = await authAPI.login(email, password);
      if (result.isSigned) {
        setCurrentUser(result.user);
        return { success: true, user: result.user };
      }
      return { success: false, user: null };
    } catch (error) {
      console.error("❌ [AuthContext] Login error:", error);
      return { success: false, user: null };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ currentUser, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
