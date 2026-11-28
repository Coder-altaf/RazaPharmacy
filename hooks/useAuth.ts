"use client";

import { useAuth as useAuthContext } from "@/context/AuthContext";

export default function useAuth() {
  const auth = useAuthContext();

  return {
    user: auth.user,
    isAuthenticated: auth.isAuthenticated,
    isLoading: auth.isLoading,
    login: auth.login,
    logout: auth.logout,
  };
}