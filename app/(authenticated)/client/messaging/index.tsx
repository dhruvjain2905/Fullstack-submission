import { useAuth } from "@/hooks/AuthContext";
import UserService from "@/lib/services/user-service";
import Messaging from "@/templates/messaging";
import React, { useEffect, useState } from "react";

export default function ClientMessagingPage() {
  const { user } = useAuth();
  const userService = new UserService();

  const [caseManagerId, setCaseManagerId] = useState<string | null>(null);

  useEffect(() => {
    if (!user.id) return;

    userService.getCaseManagersForClient(user.id).then((v) => {
      setCaseManagerId(v[0].id);
    });
  }, [user.id]);

  if (!caseManagerId) return;

  return <Messaging recipientId={caseManagerId} />;
}
