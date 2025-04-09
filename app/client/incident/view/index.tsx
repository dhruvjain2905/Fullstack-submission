import React from "react";
import { ScrollView } from "react-native";
import { Box } from "@/components/ui/box";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import { Text } from "@/components/ui/text";
import { Heading } from "@/components/ui/heading";
import { Icon } from "@/components/ui/icon";
import { SafeAreaView } from "@/components/ui/safe-area-view";
import { Pressable } from "@/components/ui/pressable";
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import { ChevronLeft, Bookmark, Link2, Info } from "lucide-react-native";
import { useRouter } from "expo-router";

// Placeholder data
const caseData = {
  time: "10:30pm",
  caseOptions: [
    "In another case",
    "Have no one to talk to",
    "Have no where to stay",
    "Addicted to a substance",
  ],
  caseManager: {
    name: "First Last",
    role: "Case manager",
    isActive: true,
  },
  resources: [
    {
      id: 1,
      title: "Covenant House California",
      description:
        "Shelter and services for homeless youth, including trafficking survivors.",
      url: "covenanthousecalifornia.org",
    },
    {
      id: 2,
      title: "Dream Center LA",
      description: "Residential recovery program for sex trafficking victims",
      url: "covenanthousecalifornia.org",
    },
  ],
};

export default function IncidentOverview() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-black">
      <ScrollView className="flex-1">
        {/* Header */}
        <Box className="pt-10 pb-4">
          <HStack className="items-center m-3">
            <Pressable
              onPress={() => router.back()}
              hitSlop={20}
              className="flex-row items-center"
            >
              <Icon as={ChevronLeft} size="md" className="text-white mr-2" />
              <Text className="text-white text-md">Home</Text>
            </Pressable>
          </HStack>
        </Box>

        {/* Today section */}
        <Box className="px-9 mt-8">
          <Heading className="text-white text-2xl font-medium">Today</Heading>
          <Heading className="text-white text-xl font-medium mt-2">
            at {caseData.time}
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
        <Box className="mx-8 mt-4 border border-gray-700 rounded-lg px-7 py-5">
          <HStack className="justify-between items-center">
            <VStack className="gap-2">
              <HStack className="bg-background-Gray1 items-center rounded-xl px-2 py-0.5 w-16 gap-1">
                <Box
                  className={`w-1 h-1 rounded-full ${caseData.caseManager.isActive ? "bg-green-500" : "bg-gray-500"}`}
                />
                <Text className="text-white text-xs font-normal">
                  {caseData.caseManager.isActive ? "Active" : "Inactive"}
                </Text>
              </HStack>
              <Text className="text-white text-lg font-normal">
                {caseData.caseManager.name}
              </Text>
              <Text className="text-white text-sm font-normal -mt-1">
                {caseData.caseManager.role}
              </Text>
            </VStack>
            <Button className="rounded-md w-16 px-1 h-9">
              <Text className="text-white text-xs text-center font-normal">
                Chat
              </Text>
            </Button>
          </HStack>
        </Box>

        {/* Suggested Resources */}
        <Box className="px-8 mt-12 mb-5">
          <Heading className="text-white text-xl font-medium">
            Suggested Resources
          </Heading>
        </Box>

        {/* Resource Cards */}
        {caseData.resources.map((resource) => (
          <Box
            key={resource.id}
            className="mx-8 mb-4 border border-gray-700 rounded-lg px-5 py-6 bg-background-BGGray"
          >
            <HStack className="gap-6 w-72">
              <Icon
                as={Bookmark}
                size="xl"
                color="white"
                className="stroke-1 mt-1"
              />
              <VStack className="gap-3 w-full">
                <Heading className="text-white text-lg font-normal">
                  {resource.title}
                </Heading>
                <HStack className="items-start gap-2">
                  <Icon as={Info} size="xs" className="mt-1" />
                  <Text className="text-gray-400 text-xs font-normal flex-1">
                    {resource.description}
                  </Text>
                </HStack>
                <HStack className="items-center gap-2">
                  <Icon as={Link2} size="xs" color="#3b82f6" />
                  <Text className="text-blue-500 text-xs font-normal">
                    {resource.url}
                  </Text>
                </HStack>
              </VStack>
            </HStack>
          </Box>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
