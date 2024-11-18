import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { SafeAreaView, View, Alert } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "@/hooks/AuthContext";

export default function SignInPage() {
  const router = useRouter();
  const { signIn } = useAuth();

  const handleSignIn = async () => {
    try {
      await signIn("jerryznr99@gmail.com", "12345678");
      router.replace("/inside");
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to sign in");
    }
  };

  return (
    <SafeAreaView>
      <View>
        <Box className="h-full w-full items-center justify-center">
          <Button
            size="md"
            variant="solid"
            action="positive"
            onPress={handleSignIn}
          >
            <ButtonText>Sign In</ButtonText>
          </Button>
        </Box>
      </View>
    </SafeAreaView>
  );
}
