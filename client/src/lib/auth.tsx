import { PrivyProvider } from "@privy-io/react-auth";
import { usePrivy } from "@privy-io/react-auth";
import { useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // This will need to be replaced with your actual Privy App ID
  const appId = import.meta.env.VITE_PRIVY_APP_ID || "YOUR_PRIVY_APP_ID";

  return (
    <PrivyProvider
      appId={appId}
      config={{
        appearance: {
          theme: "dark",
          accentColor: "#FAFF00",
          logo: undefined,
        },
        loginMethods: ["email", "wallet"],
      }}
    >
      {children}
    </PrivyProvider>
  );
}

export function useAuth() {
  const { user, authenticated, login, logout } = usePrivy();
  const queryClient = useQueryClient();

  // Sync user to our database when they log in
  const linkUser = useMutation({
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
      linkUser.mutate(user);
    }
  }, [authenticated, user]);

  return {
    user,
    authenticated,
    login,
    logout,
  };
}

export function useProgress() {
  const { user, authenticated } = usePrivy();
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
