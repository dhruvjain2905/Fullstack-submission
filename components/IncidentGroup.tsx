import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { Link } from "expo-router";
import { ChevronRight } from "lucide-react-native";
import { View } from "react-native";

interface IncidentGroupProps {
  date: string;
  tags: string[];
}

export default function IncidentGroup({ date, tags }: IncidentGroupProps) {
  return (
    <Link href="/client/incident/view" className="mb-4 w-full">
      <Box className="bg-neutral-800 rounded-xl p-4 w-full">
        <Box className="flex-row justify-between items-center mb-4">
          <Text className="text-white text-xl">{date}</Text>
          <ChevronRight color="white" size={24} />
        </Box>
        <View className="flex-row flex-wrap gap-2">
          {tags.map((tag, index) => (
            <Text
              key={index}
              className="bg-[#2A3741] text-white px-4 py-2 rounded-full text-sm"
            >
              {tag}
            </Text>
          ))}
        </View>
      </Box>
    </Link>
  );
}
