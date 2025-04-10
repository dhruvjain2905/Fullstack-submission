import { ThemedView } from "@/components/ThemedView";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { Stack, useRouter } from "expo-router";
import { SafeAreaView, View } from "react-native";

export default function IncidentReportPage({
  overline,
  title,
  children,
}: {
  overline: string;
  title: string;
  children: React.ReactNode;
}) {
  const router = useRouter();

  return (
    <ThemedView>
      <Stack.Screen
        options={{
          headerShown: true,
          headerTitle: "",
          headerBackTitle: "Back",
        }}
      />
      <SafeAreaView>
        <View className="size-full px-8 flex">
          <Box
            className="size-full"
            style={{
              paddingBottom: 32,
            }}
          >
            <View className="size-full">
              <Box className="flex-1 w-full flex flex-col">
                <Box className="mt-12 mb-12">
                  <View className="w-full flex flex-col items-center justify-end">
                    <Text className="text-lg opacity-40 mb-4">{overline}</Text>
                    <Text className="text-2xl font-bold">{title}</Text>
                  </View>
                </Box>
                {children}
              </Box>
            </View>
          </Box>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}
