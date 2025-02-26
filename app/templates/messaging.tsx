import { ThemedView } from "@/components/ThemedView";
import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Textarea, TextareaInput } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/AuthContext";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import { Link, Stack } from "expo-router";

export default function Messaging() {
  const { user } = useAuth();

  return (
    <ThemedView>
      <Stack.Screen options={{ title: "Messaging" }} />
      <Box className="h-full w-full flex flex-col justify-between">
        <Box className="absolute top-0 left-0 w-full mt-16 px-7">
          <Link href="/inside" asChild>
            <Button
              variant="link"
              action="primary"
              size="sm"
              className="gap-1 self-start"
            >
              <Entypo name="chevron-left" size={16} color="white" />
              <ButtonText size="sm" className="text-white">
                Home
              </ButtonText>
            </Button>
          </Link>
        </Box>

        <Box className="flex-1">
          <Box className="flex flex-col items-center mt-44 gap-12 px-16">
            <Box className="w-28 h-28 rounded-full flex items-center justify-center border-4 border-white bg-[#2D6A88]">
              <Text className="text-4xl font-medium">{"FL"}</Text>
            </Box>
            <Text className="text-white text-center text-lg">
              {
                "Your chat history will be saved here.\nYou can always come back here and resume this conversation."
              }
            </Text>
          </Box>
        </Box>

        <Box className="px-6 pt-3 pb-12 flex flex-row gap-3 w-full">
          <Textarea className="h-12 rounded-full px-5 border border-[#2A3741] focus:border flex-1">
            <TextareaInput placeholder="Type a message"></TextareaInput>
          </Textarea>
          <Button
            variant="link"
            action="primary"
            size="md"
            className="rounded-full h-12 w-12 bg-[#626262] flex items-center justify-center"
          >
            <Feather name="send" size={20} color="white" />
          </Button>
        </Box>
      </Box>
    </ThemedView>
  );
}
