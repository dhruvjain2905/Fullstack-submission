import Messaging from "@/templates/messaging";
import { useLocalSearchParams } from "expo-router";
import React from "react";

export default function CaseManagerMessagingPage() {
  const { id } = useLocalSearchParams();

  if (!id) return null;

  return <Messaging recipientId={id as string} />;
}
