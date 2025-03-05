import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Image } from "@/components/ui/image";
import { Link } from "expo-router";
import { SafeAreaView, View } from "react-native";

export default function ApprovalRequest() {
  return (
    <SafeAreaView className="bg-neutral-900 flex-1">
      <View className="flex-1 items-center justify-center p-6">
        <Image
          source={require("@/assets/images/icv-logo.png")}
          alt="ICV Logo"
          className="w-32 h-32 mb-8"
        />
        <Text className="text-2xl font-bold text-white text-center mb-4">
          You need approval
        </Text>
        <Text className="text-gray-300 text-center mb-8">
          This app handles sensitive information and you need to request approval from Inner City Visions to become a case manager.
        </Text>
        <Link href="/sign-in" asChild>
          <Button variant="solid" className="w-full bg-cyan-800">
            <ButtonText>Return to Sign In</ButtonText>
          </Button>
        </Link>
      </View>
    </SafeAreaView>
  );
} 