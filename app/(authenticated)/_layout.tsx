import { useAuth } from "@/hooks/AuthContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Redirect, Stack } from "expo-router";
import { useMemo } from "react";

export default function AuthLayout() {
  const { user, isLoading } = useAuth();
  const queryClient = useMemo(() => new QueryClient(), []);

  if (isLoading) return null;

  if (!user) {
    return <Redirect href="/welcome" />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <Stack
        screenOptions={{
          headerShown: true,
          headerTitle: "",
          headerBackTitle: "Back",
          headerTintColor: "#06b6d4",
        }}
      />
    </QueryClientProvider>
  );
}
