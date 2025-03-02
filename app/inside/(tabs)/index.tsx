import { Alert, Image, StyleSheet } from "react-native";

import { HelloWave } from "@/components/HelloWave";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";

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
      <Button
        size="md"
        variant="solid"
        action="negative"
        onPress={handleSignOut}
        className="mt-4"
      >
        <ButtonText>Sign Out</ButtonText>
      </Button>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome!</ThemedText>
        <HelloWave />
      </ThemedView>
      <Link href="/client/incident" asChild>
        <Button size="md" variant="solid" action="positive">
          <ButtonText>Report new Incident</ButtonText>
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
      <Link href="../emergency-contacts" asChild>
        <Button size="md" variant="solid" action="positive">
          <ButtonText>Add Emergency Contacts</ButtonText>
        </Button>
      </Link>
      <Link href="/case-manager/allclients" asChild>
        <Button size="md" variant="solid" action="positive">
          <ButtonText>Case Manager All Clients</ButtonText>
        </Button>
      </Link>
      <Link href="/case-manager/allmessages" asChild>
        <Button size="md" variant="solid" action="positive">
          <ButtonText>Case Manager All Messages</ButtonText>
        </Button>
      </Link>
      <Link href="/client/updateprofile" asChild>
        <Button size="md" variant="solid" action="positive">
          <ButtonText>Client Update Profile</ButtonText>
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
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
