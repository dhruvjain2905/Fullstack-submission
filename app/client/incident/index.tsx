import { ThemedView } from "@/components/ThemedView";
import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Textarea, TextareaInput } from "@/components/ui/textarea";
import { Link, Stack, useRouter } from "expo-router";

export default function IncidentPage() {
  const router = useRouter();

  return (
    <ThemedView>
      <Stack.Screen options={{ title: "Incident Report" }} />
      <Box className="h-full w-full px-4 py-6">
        <Text className="text-xl font-semibold mb-4">
          First, take a deep breath.
        </Text>
        <Text className="text-lg mb-6">Tell us what’s going on</Text>
        <Textarea className="wb-4 mb-4">
          <TextareaInput placeholder="Ex. I'm in a car and I don't know where I'm going"></TextareaInput>
        </Textarea>
        <Link href="client/incident/topics" asChild>
          <Button>
            <ButtonText>Help me →</ButtonText>
          </Button>
        </Link>
      </Box>
    </ThemedView>
  );
}
