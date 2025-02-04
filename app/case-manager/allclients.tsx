import { ThemedView } from "@/components/ThemedView";
import { Box } from "@/components/ui/box";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Textarea, TextareaInput } from "@/components/ui/textarea";
import AntDesign from "@expo/vector-icons/AntDesign";
import { Stack } from "expo-router";

export default function AllClientsPage() {
  return (
    <ThemedView>
      <Stack.Screen options={{ title: "All Clients" }} />
      <Box className="h-full w-full">
        <Box className="flex flex-row justify-between bg-zinc-800 p-6 pt-8 items-center">
          <Text className="text-xl font-semibold">All Clients (9)</Text>
          <Button variant="solid" action="positive" size="sm">
            <AntDesign name="plus" size={12} color="white" />
            <Text size="sm">Add new client</Text>
          </Button>
        </Box>
        <Box className="bg-zinc-900 flex flex-grow p-6 items-center">
          <Box className="bg-zinc-950 flex flex-row w-full items-center rounded-lg">
            <AntDesign name="search1" size={16} color="gray" className="p-4" />
            <Textarea className="flex-1 h-full border-0 py-1">
              <TextareaInput placeholder="Search by name"></TextareaInput>
            </Textarea>
          </Box>
          <Box className="py-2"></Box>
        </Box>
      </Box>
    </ThemedView>
  );
}
