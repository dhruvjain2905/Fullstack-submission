import { useAuth } from "@/hooks/AuthContext";
import UserService from "@/lib/services/user-service";
import Messaging from "@/templates/messaging";
import React, { useEffect, useState } from "react";
import { Text } from "react-native";

export default function ClientMessagingPage() {
  const { user } = useAuth();
  const [error, setError] = useState("");
  const userService = new UserService();

  const [caseManagerId, setCaseManagerId] = useState<string | null>(null);

  useEffect(() => {
    if (!user.id) return;
    userService.getCaseManagersForClient(user.id).then((v) => {
      if (!v || v.length === 0) {
        setError('Messaging is not available until you are assigned a case manager.');
      } else {
        setCaseManagerId(v[0].id);
      }
    });
  }, [user.id]);

  if (!caseManagerId) return <Text>{error}</Text>;

  return <Messaging recipientId={caseManagerId} />;
}
