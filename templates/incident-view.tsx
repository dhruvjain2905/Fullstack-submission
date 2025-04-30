import BookmarkCard from "@/components/BookmarkCard";
import { ThemedView } from "@/components/ThemedView";
import { Box } from "@/components/ui/box";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { HStack } from "@/components/ui/hstack";
import { SafeAreaView } from "@/components/ui/safe-area-view";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { useBookmarks } from "@/hooks/useBookmarks";
import { Resource } from "@/lib/types/resource";
import React from "react";
import { ScrollView } from "react-native";

interface InterfaceTemplateProps {
  date: string;
  tags: string[];
  isLoading?: boolean;
  resources: Resource[];
}

export default function InterfaceTemplate({
  date,
  tags,
  resources,
  isLoading = false,
}: InterfaceTemplateProps) {
  const { savedItemIds, toggleBookmark } = useBookmarks();

  const caseData = {
    time: date,
    caseOptions: tags,
    caseManager: {
      name: "First Last",
      role: "Case manager",
      isActive: true,
    },
    resources: resources,
  };

  return (
    <ThemedView className="flex-1">
      <SafeAreaView className="flex-1">
        <ScrollView className="flex-1">
          {/* Today section */}
          <Box className="px-8 mt-12">
            <Heading className="text-white text-2xl font-medium">
              {date}
            </Heading>
            <Heading className="text-white text-xl font-medium mt-2">
              at 10:30pm
            </Heading>
          </Box>

          {/* Case buttons */}
          <Box className="px-8 mt-6 flex-row flex-wrap gap-2">
            {caseData.caseOptions.map((tag, index) => (
              <Text
                key={index}
                className="bg-background-blueGray text-white px-3.5 py-1 rounded-full text-xs border border-border-tag font-normal"
              >
                {tag}
              </Text>
            ))}
          </Box>

          {/* Case manager card */}
          <Box className="mx-8 mt-4 border border-neutral-700 rounded-lg px-7 py-5">
            <HStack className="justify-between items-center">
              <VStack className="gap-2">
                <Text className="text-white text-lg font-normal">
                  {caseData.caseManager.name}
                </Text>
                <Text className="text-white text-sm font-normal -mt-1">
                  {caseData.caseManager.role}
                </Text>
              </VStack>
              <Button className="rounded-md w-20 px-1 h-10">
                <Text className="text-white text-sm text-center font-normal">
                  Chat
                </Text>
              </Button>
            </HStack>
          </Box>

          {/* Suggested Resources */}
          <Box className="px-8 mt-8">
            <Heading className="text-white text-xl font-medium mb-4">
              Suggested Resources
            </Heading>

            {/* Resource Cards */}
            {caseData.resources.map((resource, i) => (
              <BookmarkCard
                key={i}
                item={{
                  resource_id: resource.id,
                  resource,
                  isSaved: savedItemIds.includes(resource.id),
                }}
                onToggle={toggleBookmark}
              />
            ))}
          </Box>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}
