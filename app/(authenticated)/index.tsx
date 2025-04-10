import { ThemedView } from "@/components/ThemedView";
import { Box } from "@/components/ui/box";
import { useAuth } from "@/hooks/AuthContext";
import { UserRole } from "@/lib/types/user";
import { useRouter } from "expo-router";
import { useEffect } from "react";

export default function HomePage() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    requestAnimationFrame(() =>
      router.replace(
        user.role === UserRole.CASE_MANAGER
          ? "/case-manager/home"
          : "/client/home"
      )
    );
  }, [user.role]);

  return (
    <ThemedView>
      <Box className="size-full" />
    </ThemedView>
  );
}
