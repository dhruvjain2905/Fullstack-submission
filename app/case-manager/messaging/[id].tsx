import React from "react";
import { useLocalSearchParams } from "expo-router";
import Messaging from "../../templates/messaging";
import { View, StyleSheet } from "react-native";
import { useAuth } from "@/hooks/AuthContext";

export default function CaseManagerMessagingPage() {
  const { id } = useLocalSearchParams();
  const { user } = useAuth();

  if (!id || !user) return null;

  return (
    <View style={styles.root}>
      <Messaging caseId={id as string} userId={user.id} userRole="case-manager" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#fff',
  },
});