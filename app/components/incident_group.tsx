import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { View, TouchableOpacity } from "react-native";
import React from "react";

interface IncidentGroupProps {
  date: string;
  tags: string[];
}

const IncidentGroup: React.FC<IncidentGroupProps> = ({ date, tags }) => (
  <Box className="bg-neutral-800 rounded-xl p-4 mb-4">
    <View className="flex-row justify-between items-center mb-3">
      <Text className="text-white text-lg">{date}</Text>
      <TouchableOpacity>
        <Text className="text-white">→</Text>
      </TouchableOpacity>
    </View>
    <View className="flex-row flex-wrap gap-2">
      {tags.map((tag, index) => (
        <Box key={index} className="bg-neutral-700 rounded-full px-4 py-2">
          <Text className="text-white">{tag}</Text>
        </Box>
      ))}
    </View>
  </Box>
);

export default IncidentGroup;