import Messaging from "@/app/templates/messaging";
import { ThemedView } from "@/components/ThemedView";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/hooks/AuthContext";
import UserService from "@/lib/services/user-service";
import { Stack } from "expo-router";
import { useEffect, useState } from "react";

export default function ClientChat() {
  const { user } = useAuth();
  const userService = new UserService();
  const [recipientId, setRecipientId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCaseManager = async () => {
      try {
        const caseManager = await userService.getCaseManagersForClient(user.id);
        setRecipientId(caseManager[0].id);
      } catch (error) {
        console.error("Error fetching case manager:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCaseManager();
  }, [user.id]);

  if (loading) {
    return (
      <Text className="w-full h-full flex items-center justify-center">
        Loading...
      </Text>
    );
  }

  if (!recipientId) {
    return (
      <Text className="w-full h-full flex items-center justify-center">
        No case manager found.
      </Text>
    );
  }

  return (
    <ThemedView>
      <Stack.Screen options={{ title: "Client Chat" }} />
      <Messaging recipientId={recipientId} />
    </ThemedView>
  );
}
