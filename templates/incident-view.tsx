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
import { Case } from "@/lib/types/case";
import { Resource } from "@/lib/types/resource";
import { DateTime } from "luxon";
import React from "react";
import { ScrollView } from "react-native";

interface InterfaceTemplateProps {
  caseDetails: Case;
  tags: string[];
  resources: Resource[];
  isCaseManager?: boolean;
}

export default function InterfaceTemplate({
  caseDetails,
  tags,
  resources,
  isCaseManager = false,
}: InterfaceTemplateProps) {
  const { savedItemIds, toggleBookmark } = useBookmarks();

  return (
    <ThemedView className="flex-1">
      <SafeAreaView className="flex-1">
        <ScrollView className="flex-1">
          {/* Today section */}
          <Box className="px-8 mt-12">
            <Heading className="text-white text-2xl font-medium">
              {DateTime.fromISO(caseDetails.created_at, {
                zone: "utc",
              })
                .setZone(DateTime.local().zoneName)
                .toLocaleString(DateTime.DATE_FULL)}
            </Heading>
            <Heading className="text-white text-xl font-medium mt-2">
              at 10:30pm
            </Heading>
          </Box>

          {/* Case buttons */}
          <Box className="px-8 mt-6 flex-row flex-wrap gap-2">
            {tags.map((tag, index) => (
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
                <Text className="text-white text-lg font-normal">{"Name"}</Text>
                <Text className="text-white text-sm font-normal -mt-1">
                  {"case manager"}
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
            {resources.map((resource, i) => (
              <BookmarkCard
                key={i}
                item={{
                  resource_id: resource.id,
                  resource,
                  isSaved: savedItemIds.includes(resource.id),
                }}
                onToggle={toggleBookmark}
                isCaseManager={isCaseManager}
              />
            ))}
          </Box>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}
