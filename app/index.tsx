import { useAuth } from "@/hooks/AuthContext";
import { Redirect } from "expo-router";

export default function HomePage() {
  const { user, isLoading } = useAuth();

  if (!isLoading) {
    if (!user) {
      return <Redirect href="/sign-in" />;
    } else {
      return <Redirect href="/inside" />;
    }
  }

  return null;
}
