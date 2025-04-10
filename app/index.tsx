import { useAuth } from "@/hooks/AuthContext";
import { UserRole } from "@/lib/types/user";
import { Redirect } from "expo-router";

export default function HomePage() {
  const { user, isLoading } = useAuth();

  if (!isLoading) {
    if (!user) {
      return <Redirect href="/welcome" />;
    } else {
      // Route based on user role
      return user.role === UserRole.CASE_MANAGER ? (
        <Redirect href="/case-manager/home" />
      ) : (
        <Redirect href="/client/home" />
      );
    }
  }

  return null;
}
