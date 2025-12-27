import { createContext, useContext, useState, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

interface AuthContextType {
  user: any;
  authenticated: boolean;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState(null);
  const [authenticated, setAuthenticated] = useState(false);
  const appId = import.meta.env.VITE_PRIVY_APP_ID;
  const hasValidAppId = appId && appId !== "YOUR_PRIVY_APP_ID";

  useEffect(() => {
    // Try to load Privy dynamically only if we have a valid app ID
    if (hasValidAppId) {
      import("@privy-io/react-auth").then(({ PrivyProvider }) => {
        console.log("Privy available, will use real auth");
      });
    }
  }, [hasValidAppId]);

  const login = () => {
    if (!hasValidAppId) {
      alert("Authentication is not configured. Please set VITE_PRIVY_APP_ID in environment variables.");
      return;
    }
    // Real Privy login would go here
  };

  const logout = () => {
    setUser(null);
    setAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, authenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

export function useProgress() {
  const { user, authenticated } = useAuth();
  const queryClient = useQueryClient();

  const { data: progress = [], isLoading } = useQuery({
    queryKey: ["progress", user?.id],
    queryFn: async () => {
      if (!user?.id) return [];
      const response = await fetch(`/api/progress?privyId=${user.id}`);
      if (!response.ok) return [];
      return response.json();
    },
    enabled: authenticated && !!user,
  });

  const updateProgress = useMutation({
    mutationFn: async ({ lessonId, completed }: { lessonId: string; completed: boolean }) => {
      if (!user?.id) throw new Error("Not authenticated");
      const response = await fetch(`/api/progress/${lessonId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ privyId: user.id, completed }),
      });
      if (!response.ok) throw new Error("Failed to update progress");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["progress"] });
    },
  });

  const isLessonCompleted = (lessonId: string) => {
    return progress.some((p: any) => p.lessonId === lessonId && p.completed);
  };

  return {
    progress,
    isLoading,
    updateProgress: updateProgress.mutate,
    isLessonCompleted,
  };
}
