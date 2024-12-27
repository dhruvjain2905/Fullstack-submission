import { useAuth } from "@/hooks/AuthContext";
import { Redirect, useRouter } from "expo-router";

export default function HomePage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  const handleNavigation = () => {
    if (user) {
      router.push("/inside");
    } else {
      router.push("/");
    }
  };

  if (!isLoading) {
    if (!user) {
      return <Redirect href="/sign-in" />;
    } else {
      return <Redirect href="/inside" />;
    }
  }

  return null;
}
