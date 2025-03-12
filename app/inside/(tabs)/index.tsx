import ParallaxScrollView from "@/components/ParallaxScrollView";
import { Button, ButtonText } from "@/components/ui/button";
import { useAuth } from "@/hooks/AuthContext";
import { Link, useRouter } from "expo-router";
import { Alert, Image, StyleSheet, View, TouchableOpacity } from "react-native";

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
  const clientCaseId = "019f68a5-3f34-4ced-97a9-42f7026ff744"; // Replace with actual logic for fetching dynamic IDs
  const caseManagerCaseId = "019f68a5-3f34-4ced-97a9-42f7026ff744"; // Replace with actual logic for fetching dynamic IDs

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
      <View>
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

        <Link href="/client/saved" asChild>
          <Button size="md" variant="solid" action="positive">
            <ButtonText>Saved Resources</ButtonText>
          </Button>
        </Link>
        <Link href="/case-manager/caselist" asChild>
          <Button size="md" variant="solid" action="positive">
            <ButtonText>Case Manager Case List</ButtonText>
          </Button>
        </Link>

        {/* Client Messaging Button */}
        <Button
          size="md"
          variant="solid"
          action="positive"
          className="mt-4"
          onPress={() => router.push(`/client/messaging/${clientCaseId}`)}
        >
          <ButtonText>Client Messaging (Case ID: {clientCaseId})</ButtonText>
        </Button>
        {/* Case Manager Messaging Button */}
        <Button
          size="md"
          variant="solid"
          action="positive"
          className="mt-4"
          onPress={() =>
            router.push(`/case-manager/messaging/${caseManagerCaseId}`)
          }
        >
          <ButtonText>
            Case Manager Messaging (Case ID: {caseManagerCaseId})
          </ButtonText>
        </Button>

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
        <Link href="/client/chat" asChild>
          <Button size="md" variant="solid" action="positive">
            <ButtonText>Client Chat</ButtonText>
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
      </View>

      {/* Add the FAB */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push("/client/incident")}
      >
        <Image 
          source={require("@/assets/images/report-button.png")}
          style={styles.fabImage}
          resizeMode="contain"
        />
      </TouchableOpacity>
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
  fab: {
    position: 'absolute',
    width: 64,
    height: 64,
    right: 20,
    bottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabImage: {
    width: '100%',
    height: '100%',
  }
});
