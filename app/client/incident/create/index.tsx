import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { Stack, useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator } from "react-native";

export default function CreatePage() {
  const router = useRouter();

  useEffect(() => {
    // Simulate a 5-second delay before navigating to the next page
    const timer = setTimeout(() => {
      router.dismissTo("/client/home");
      router.push("/client/incident/view");
    }, 1000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <>
      <Stack.Screen options={{ title: "Creating incident..." }} />
      <Box className="h-full w-full px-4 py-6">
        {/* Header */}
        <Box className="mb-8">
          <Text className="text-xl font-semibold mb-4">
            Don't worry, we can help.
          </Text>
          <Text className="text-lg">Creating incident report</Text>
        </Box>

        {/* Steps */}
        <Box className="space-y-6">
          {/* Step 1 */}
          <Box className="bg-gray-100 p-4 rounded-md flex-row items-center">
            <ActivityIndicator size="small" className="mr-4" />
            <Text className="text-lg font-medium">
              Contacting your case manager
            </Text>
          </Box>

          {/* Step 2 */}
          <Box className="bg-gray-100 p-4 rounded-md flex-row items-center">
            <ActivityIndicator size="small" className="mr-4" />
            <Text className="text-lg font-medium">
              Contacting your emergency contacts
            </Text>
          </Box>

          {/* Step 3 */}
          <Box className="bg-gray-100 p-4 rounded-md flex-row items-center">
            <ActivityIndicator size="small" className="mr-4" />
            <Text className="text-lg font-medium">
              Gathering resources for you
            </Text>
          </Box>
        </Box>
      </Box>
    </>
  );
}
