import { useAuth } from "@/hooks/AuthContext";
import { Redirect, Stack } from "expo-router";

export default function AuthLayout() {
  const { user, isLoading } = useAuth();

  if (isLoading) return null;

  if (!user) {
    return <Redirect href="/welcome" />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerTitle: "",
        headerBackTitle: "Back",
        headerTintColor: "#4EA0C9",
        headerTitleStyle: {
          color: "#fff",
        },
      }}
    />
  );
}
