import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { SafeAreaView, View } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "@/hooks/AuthContext";

export default function HomePage() {
  const { user } = useAuth();
  const router = useRouter();

  const handleNavigation = () => {
    if (user) {
      router.push("/inside");
    } else {
      router.push("/sign-in");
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
            onPress={handleNavigation}
          >
            <ButtonText>Open App</ButtonText>
          </Button>
        </Box>
      </View>
    </SafeAreaView>
  );
}
