import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Stack, useRouter } from "expo-router";
import { ScrollView } from "react-native";

export default function ViewPage() {
  const router = useRouter();

  return (
    <>
      <Stack.Screen options={{ title: "Incident" }} />

      <Box className="h-full w-full px-4 py-6">
        <Text className="text-xl font-semibold mb-4">Incident report</Text>
        <Text className="text-lg mb-4">Today at 00:00pm</Text>

        <Box className="mb-6">
          <Text className="text-base mb-2">Status</Text>
          <Button className="w-24">
            <ButtonText>Chat</ButtonText>
          </Button>
        </Box>

        <ScrollView className="h-1/2">
          <Text className="text-lg font-semibold mb-4">
            Suggested Resources
          </Text>

          {Array(3)
            .fill(null)
            .map((_, index) => (
              <Box key={index} className="border rounded p-4 mb-4">
                <Text className="text-sm mb-2">Category</Text>
                <Text className="text-base mb-2">Title</Text>
                <Button className="w-20">
                  <ButtonText>Save</ButtonText>
                </Button>
              </Box>
            ))}
        </ScrollView>
      </Box>
    </>
  );
}
