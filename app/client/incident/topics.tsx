import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Stack, useRouter } from "expo-router";

export default function TopicsPage() {
  const router = useRouter();

  return (
    <>
      <Stack.Screen options={{ title: "Incident Topics" }} />
      <Box className="h-full w-full px-4 py-6">
        <Text className="text-xl font-semibold mb-4">
          Don’t worry, we can help.
        </Text>
        <Text className="text-lg mb-6">Is this what’s happening?</Text>

        <Box className="mb-4">
          <Text className="border p-4 rounded mb-2">In another state</Text>
          <Text className="border p-4 rounded mb-2">
            Have no one to talk to
          </Text>
          <Text className="border p-4 rounded">
            Have no where to stay the night
          </Text>
        </Box>

        <Button onPress={() => router.push("/client/incident/create")}>
          <ButtonText> Help me → </ButtonText>
        </Button>
      </Box>
    </>
  );
}
