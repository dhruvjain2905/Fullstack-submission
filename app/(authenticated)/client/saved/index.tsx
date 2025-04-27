import { ThemedView } from "@/components/ThemedView";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import { HStack } from "@/components/ui/hstack";
import { Icon } from "@/components/ui/icon";
import { Pressable } from "@/components/ui/pressable";
import { SafeAreaView } from "@/components/ui/safe-area-view";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { useAuth } from "@/hooks/AuthContext";
import BookmarkService, {
  BookmarkWithResource,
} from "@/lib/services/bookmark-service";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import { Info, Link2 } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { ScrollView, Image } from "react-native";
import EmptyResources from "@/assets/icons/emptyresources.svg";

type LocalBookmark = BookmarkWithResource & { isSaved: boolean };

const SavedResources = () => {
  const router = useRouter();
  const { user } = useAuth();
  const [savedItems, setSavedItems] = useState<LocalBookmark[]>([]);
  const bookmarkService = new BookmarkService();

  useEffect(() => {
    if (!user?.id) return;
    bookmarkService
      .getBookmarksByUserId(user.id)
      .then((data) =>
        setSavedItems(data.map((b) => ({ ...b, isSaved: true })))
      );
  }, [user?.id]);

  const onBookmarkPress = async (resourceId: string) => {
    if (!user) return;
    const currentlySaved = savedItems.find(
      (b) => b.resource_id === resourceId
    )?.isSaved;
    if (currentlySaved === undefined) return;

    try {
      if (currentlySaved) {
        await bookmarkService.removeBookmark(user.id, resourceId);
      } else {
        await bookmarkService.addBookmark(user.id, resourceId);
      }
      setSavedItems((prev) =>
        prev.map((b) =>
          b.resource_id === resourceId ? { ...b, isSaved: !currentlySaved } : b
        )
      );
    } catch (e) {
      console.error("bookmark toggle failed:", e);
    }
  };

  return (
    <ThemedView className="flex-1">
      <SafeAreaView className="flex-1">
        <ScrollView className="flex-1">
          <Box className="flex-1 px-4 pt-9">
            <Box className="w-full items-center">
              <Heading className="text-white text-2xl font-medium mt-6 mb-12">
                Saved Resources
              </Heading>
            </Box>
            {savedItems.length === 0 ? (
              <VStack className="items-center space-y-4 mt-10">
                <EmptyResources width={120} height={120} className="mb-4" />
                <Text className="text-gray-400 text-center mt-4">
                  Resources you save will be shown here. You have no saved resources yet.
                </Text>
              </VStack>
            ) : (
              <VStack className="flex flex-col space-y-3">
                {savedItems.map((item, i) => (
                  <Pressable
                    key={item.resource_id}
                    onPress={() => {
                      const url = item.resources.url.startsWith("http")
                        ? item.resources.url
                        : `https://${item.resources.url}`;
                      Linking.openURL(url);
                    }}
                  >
                    <Box
                      key={item.resource_id}
                      className="mx-4 mb-4 border border-gray-700 rounded-lg px-5 py-6 bg-background-BGGray"
                    >
                      <HStack className="gap-6 w-72">
                        <Pressable
                          onPress={() => onBookmarkPress(item.resource_id)}
                        >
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
                        <VStack className="gap-3 w-full">
                          <Heading className="text-white text-lg font-normal">
                            {item.resources.title}
                          </Heading>
                          <HStack className="items-start gap-2">
                            <Icon as={Info} size="xs" className="mt-1" />
                            <Text className="text-gray-400 text-xs font-normal flex-auto pr-5">
                              {item.resources.content}
                            </Text>
                          </HStack>
                          <HStack className="items-center gap-2">
                            <Icon as={Link2} size="xs" color="#3b82f6" />
                            <Text className="text-blue-500 text-xs font-normal">
                              {item.resources.url}
                            </Text>
                          </HStack>
                        </VStack>
                      </HStack>
                    </Box>
                  </Pressable>
                ))}
              </VStack>
            )}
          </Box>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
};

export default SavedResources;
