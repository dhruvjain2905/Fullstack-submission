import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { Stack } from "expo-router";
import { View, Button } from "react-native";

export default function IncidentPage() {
  return (
    <>
      <Stack.Screen
        options={{
          title: "Incident Report",
        }}
      />
      <View>
        <Box className="h-full w-full items-center justify-center">
          <Text>Incident Report Page</Text>
        </Box>
      </View>
    </>
  );
}
