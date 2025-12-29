import { PrivyProvider, usePrivy } from "@privy-io/react-auth";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

interface AuthContextType {
  user: any;
  authenticated: boolean;
  login: () => void;
  logout: () => void;
  walletAddress?: string;
}

const AuthContext = createContext<AuthContextType | null>(null);

function AuthProviderInner({ children }: { children: ReactNode }) {
  const { user, authenticated, login, logout } = usePrivy();
  const queryClient = useQueryClient();

  // Sync user to database when authenticated
  const linkUserMutation = useMutation({
    mutationFn: async (privyUser: any) => {
      const response = await fetch("/api/auth/link-user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          privyId: privyUser.id,
          email: privyUser.email?.address || null,
          walletAddress: privyUser.wallet?.address || null,
        }),
      });
      if (!response.ok) throw new Error("Failed to link user");
      return response.json();
    },
  });

  useEffect(() => {
    if (authenticated && user) {
      linkUserMutation.mutate(user);
    }
  }, [authenticated, user]);

  const walletAddress = user?.wallet?.address;

  return (
    <AuthContext.Provider value={{ user, authenticated, login, logout, walletAddress }}>
      {children}
    </AuthContext.Provider>
  );
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const appId = import.meta.env.VITE_PRIVY_APP_ID || "cmjr4ih340021l20cgc5tf7m4";

  return (
    <PrivyProvider
      appId={appId}
      config={{
        appearance: {
          theme: "dark",
          accentColor: "#FAFF00",
        },
        loginMethods: ["email", "wallet"],
      }}
    >
      <AuthProviderInner>{children}</AuthProviderInner>
    </PrivyProvider>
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
