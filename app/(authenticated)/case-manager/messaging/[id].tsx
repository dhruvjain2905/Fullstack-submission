import Messaging from "@/templates/messaging";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { View } from "react-native";

export default function CaseManagerMessagingPage() {
  const { id } = useLocalSearchParams();

  if (!id) return null;

  return (
    <View>
      <Messaging recipientId={id as string} />
    </View>
  );
}
