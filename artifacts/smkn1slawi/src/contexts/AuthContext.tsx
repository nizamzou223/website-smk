import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useGetMe, useLogin, useLogout } from "@workspace/api-client-react";
import type { CurrentUser } from "@workspace/api-client-react";

interface AuthContextType {
  user: CurrentUser | null;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("smkn1_token"));

  const { data: user, isLoading, refetch } = useGetMe({
    query: {
      enabled: !!token,
      retry: false,
      queryKey: ["get-me", token],
    },
  });

  const loginMutation = useLogin();
  const logoutMutation = useLogout();

  async function login(username: string, password: string) {
    const result = await loginMutation.mutateAsync({ data: { username, password } });
    if (result?.token) {
      localStorage.setItem("smkn1_token", result.token);
      setToken(result.token);
      await refetch();
    }
  }

  function logout() {
    logoutMutation.mutate({ headers: { Authorization: `Bearer ${token}` } } as any);
    localStorage.removeItem("smkn1_token");
    setToken(null);
  }

  return (
    <AuthContext.Provider value={{ user: user ?? null, isLoading: !!token && isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
