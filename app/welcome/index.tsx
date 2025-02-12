import { Alert, SafeAreaView, View } from "react-native";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { Image } from "@/components/ui/image";
import { Button, ButtonText } from "@/components/ui/button";
import { useRouter } from "expo-router";

export default function WelcomePage() {
  const router = useRouter();

  const signUpPush = () => {
    router.push("/sign-up");
  };

  const logInPush = () => {
    router.push("/sign-in");
  };

  return (
    <SafeAreaView className="bg-neutral-900">
      <View>
        <Box className="h-full w-full items-center justify-center">
          <View className="w-96 max-md space-y-6 items-center mb-14">
            <Image
              source={require("/assets/images/icv-logo.png")}
              alt="Logo"
              className="w-32 h-32 mb-16"
            />
            <Text className="text-2xl font-bold text-center mb-8">
              Welcome, let's get started
            </Text>

            <Button
              className="bg-cyan-700 mb-6 h-16 w-full"
              size="xl"
              variant="solid"
              action="positive"
              onPress={signUpPush}
            >
              <ButtonText className="text-white">Sign Up</ButtonText>
            </Button>

            <Button
              className="bg-cyan-700 mb-6 h-16 w-full"
              size="xl"
              variant="solid"
              action="positive"
              onPress={logInPush}
            >
              <ButtonText className="text-white">Log In</ButtonText>
            </Button>
          </View>
        </Box>
      </View>
    </SafeAreaView>
  );
}
