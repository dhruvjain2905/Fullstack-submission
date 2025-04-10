import { ThemedView } from "@/components/ThemedView";
import { Box } from "@/components/ui/box";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { useRouter } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import { Pressable, SafeAreaView, View } from "react-native";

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
      <SafeAreaView className="size-full">
        <Box className="px-8 py-4 size-full flex flex-col">
          <Pressable
            onPress={() => router.back()}
            className="flex items-center justify-center w-8 h-8 bg-gray-700 rounded-full"
          >
            <Icon as={ChevronLeft} size="md" className="text-white" />
          </Pressable>
          <Box className="flex-1 w-full flex flex-col">
            <Box className="mt-8 mb-8">
              <View className="w-full flex flex-col items-center justify-end">
                <Text className="text-lg opacity-40 mb-4">{overline}</Text>
                <Text className="text-2xl font-bold">{title}</Text>
              </View>
            </Box>
            {children}
          </Box>
        </Box>
      </SafeAreaView>
    </ThemedView>
  );
}
