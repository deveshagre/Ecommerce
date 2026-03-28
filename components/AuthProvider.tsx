"use client";

import { User } from "@/lib/types";
import { UserStore, initDB } from "@/lib/db";
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type AuthContextValue = {
  user: User | null;
  isAdmin: boolean;
  loading: boolean;
  login: (email: string, password: string) => { error?: string };
  signup: (name: string, email: string, password: string) => { error?: string };
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initDB();
    const saved = UserStore.getCurrentUser();
    if (saved) setUser(saved);
    setLoading(false);
  }, []);

  const login = useCallback((email: string, password: string) => {
    const result = UserStore.login(email, password);
    if (result.user) {
      setUser(result.user);
      UserStore.setCurrentUser(result.user);
      return {};
    }
    return { error: result.error };
  }, []);

  const signup = useCallback((name: string, email: string, password: string) => {
    const result = UserStore.signup(name, email, password);
    if (result.user) {
      setUser(result.user);
      UserStore.setCurrentUser(result.user);
      return {};
    }
    return { error: result.error };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    UserStore.setCurrentUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAdmin: user?.role === "admin",
      loading,
      login,
      signup,
      logout,
    }),
    [user, loading, login, signup, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
