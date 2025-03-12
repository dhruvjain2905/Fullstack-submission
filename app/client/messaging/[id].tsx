import { useLocalSearchParams } from "expo-router";
import React from "react";
import { View } from "react-native";
import Messaging from "../../templates/messaging";

export default function ClientMessagingPage() {
  const { id } = useLocalSearchParams();

  if (!id) return null;

  return (
    <View>
      <Messaging recipientId={id as string} />
    </View>
  );
}
