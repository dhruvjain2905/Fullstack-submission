import { BookmarkWithResource } from "@/lib/services/bookmark-service";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Link2 } from "lucide-react-native";
import { Linking } from "react-native";
import { Box } from "./ui/box";
import { Heading } from "./ui/heading";
import { HStack } from "./ui/hstack";
import { Icon } from "./ui/icon";
import { Pressable } from "./ui/pressable";
import { Text } from "./ui/text";
import { VStack } from "./ui/vstack";

export default function BookmarkCard({
  item,
  isCaseManager = false,
  onToggle,
}: {
  item: BookmarkWithResource & { isSaved: boolean };
  isCaseManager?: boolean;
  onToggle: (id: string) => void;
}) {
  return (
    <Pressable
      key={item.resource_id}
      onPress={() => {
        const url = item.resource.url.startsWith("http")
          ? item.resource.url
          : `https://${item.resource.url}`;
        Linking.openURL(url);
      }}
    >
      <Box
        key={item.resource_id}
        className="mb-4 border border-neutral-700 rounded-lg bg-background-BGGray"
      >
        <HStack className="w-full px-5 py-6 gap-6">
          {!isCaseManager && (
            <Pressable onPress={() => onToggle(item.resource_id)}>
              {item.isSaved ? (
                <MaterialIcons
                  name="bookmark"
                  size={24}
                  color="white"
                  className="mt-1"
                />
              ) : (
                <MaterialIcons
                  name="bookmark-border"
                  size={24}
                  color="white"
                  className="mt-1"
                />
              )}
            </Pressable>
          )}

          <VStack className="gap-3 flex-1">
            <Heading className="text-white text-lg font-normal">
              {item.resource.title}
            </Heading>
            <HStack className="items-start gap-2">
              <Text className="text-gray-400 text-xs font-normal flex-auto pr-5">
                {item.resource.content}
              </Text>
            </HStack>
            <HStack className="items-center gap-2">
              <Icon as={Link2} size="xs" color="#3b82f6" />
              <Text className="text-blue-500 text-xs font-normal">
                {item.resource.url}
              </Text>
            </HStack>
          </VStack>
        </HStack>
      </Box>
    </Pressable>
  );
}
