import { PrivyProvider } from "@privy-io/react-auth";
import { usePrivy } from "@privy-io/react-auth";
import { useEffect, createContext, useContext, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const MockAuthContext = createContext<any>(null);

// Fallback auth when Privy is not configured
function MockAuthProvider({ children }: { children: React.ReactNode }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  return (
    <MockAuthContext.Provider value={{ authenticated, user, login: () => {}, logout: () => {} }}>
      {children}
    </MockAuthContext.Provider>
  );
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const appId = import.meta.env.VITE_PRIVY_APP_ID;
  
  // If no Privy App ID, use mock auth
  if (!appId || appId === "YOUR_PRIVY_APP_ID") {
    return <MockAuthProvider>{children}</MockAuthProvider>;
  }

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
  const mockAuth = useContext(MockAuthContext);
  let privyAuth: any;
  
  try {
    privyAuth = usePrivy();
  } catch {
    // Privy not available, use mock
    return {
      user: null,
      authenticated: false,
      login: () => alert("Please set VITE_PRIVY_APP_ID to enable authentication"),
      logout: () => {},
    };
  }

  const { user, authenticated, login, logout } = privyAuth;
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
