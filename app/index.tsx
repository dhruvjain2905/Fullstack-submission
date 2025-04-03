import { useAuth } from "@/hooks/AuthContext";
import { Redirect } from "expo-router";

export default function HomePage() {
  const { user, isLoading } = useAuth();

  if (!isLoading) {
    if (!user) {
      return <Redirect href="/welcome" />;
    } else {
      return <Redirect href="/client/home" />;
    }
  }

  return null;
}
