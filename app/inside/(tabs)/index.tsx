import { Alert, Image, StyleSheet } from "react-native";
import { Image, StyleSheet, Platform, Alert } from "react-native";
import { HelloWave } from "@/components/HelloWave";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";

import { useAuth } from "@/hooks/AuthContext";
import { Link, useRouter } from "expo-router";
import { Button, ButtonText } from "@/components/ui/button";
import { useAuth } from "@/hooks/AuthContext";
import { Link, useRouter } from "expo-router";

export default function HomeScreen() {
  const { signOut } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to sign out");
    }
  };

  // Simulating dynamic case IDs for demonstration
  const clientCaseId = "123"; // Replace with actual logic for fetching dynamic IDs
  const caseManagerCaseId = "456"; // Replace with actual logic for fetching dynamic IDs

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      {/* Sign Out Button */}
      <Button
        size="md"
        variant="solid"
        action="negative"
        onPress={handleSignOut}
        className="mt-4"
      >
        <ButtonText>Sign Out</ButtonText>
      </Button>

      {/* Welcome Header */}
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome!</ThemedText>
        <HelloWave />
      </ThemedView>

      {/* Report New Incident Link */}
      <Link href="/client/incident" asChild>
        <Button size="md" variant="solid" action="positive">
          <ButtonText>Report New Incident</ButtonText>
        </Button>
      </Link>
      
      <Link href="/client/caselist" asChild>
        <Button size="md" variant="solid" action="positive">
          <ButtonText>Client Case List</ButtonText>
        </Button>
      </Link>

      <Link href="/case-manager/caselist" asChild>
        <Button size="md" variant="solid" action="positive">
          <ButtonText>Case Manager Case List</ButtonText>
        </Button>
      </Link>

      {/* Client Messaging Link */}
      <Link href={`/client/messaging/${clientCaseId}`} asChild>
        <Button size="md" variant="solid" action="positive" className="mt-4">
          <ButtonText>Client Messaging (Case ID: {clientCaseId})</ButtonText>
        </Button>x
      </Link>

      {/* Case Manager Messaging Link */}
      <Link href={`/case-manager/messaging/${caseManagerCaseId}`} asChild>
        <Button size="md" variant="solid" action="positive" className="mt-4">
          <ButtonText>Case Manager Messaging (Case ID: {caseManagerCaseId})</ButtonText>
        </Button>
      </Link>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});