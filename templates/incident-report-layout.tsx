import { ThemedView } from "@/components/ThemedView";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { SafeAreaView } from "react-native";

export default function IncidentReportLayout({
  overline,
  title,
  children,
}: {
  overline: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <ThemedView>
      <SafeAreaView>
        <Box className="h-full w-full px-8 py-12 flex flex-col">
          <Box className="w-full flex flex-col items-center justify-end py-8">
            <Text className="text-lg opacity-40 mb-4">{overline}</Text>
            <Text className="text-2xl font-bold">{title}</Text>
          </Box>
          {children}
        </Box>
      </SafeAreaView>
    </ThemedView>
  );
}
