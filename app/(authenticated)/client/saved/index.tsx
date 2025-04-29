import EmptyResources from "@/assets/icons/emptyresources.svg";
import BookmarkCard from "@/components/BookmarkCard";
import { ThemedView } from "@/components/ThemedView";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import { SafeAreaView } from "@/components/ui/safe-area-view";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { useBookmarks } from "@/hooks/useBookmarks";
import React from "react";
import { ScrollView } from "react-native";

const SavedResources = () => {
  const { savedItems, savedItemIds, toggleBookmark } = useBookmarks();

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
                  Resources you save will be shown here. You have no saved
                  resources yet.
                </Text>
              </VStack>
            ) : (
              <VStack className="flex flex-col space-y-3">
                {savedItems.map((item, i) => (
                  <BookmarkCard
                    key={i}
                    item={{
                      ...item,
                      isSaved: savedItemIds.includes(item.resource_id),
                    }}
                    onToggle={toggleBookmark}
                  />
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
