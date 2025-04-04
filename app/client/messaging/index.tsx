import React from "react";
import { View } from "react-native";
import Messaging from "../../templates/messaging";

export default function ClientMessagingPage() {
  return (
    <View>
      <Messaging recipientId={""} />
    </View>
  );
}
