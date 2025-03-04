import { Box } from "@/components/ui/box";
import { Card } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { HStack } from "@/components/ui/hstack";
import { Icon } from "@/components/ui/icon";
import { Pressable } from "@/components/ui/pressable";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { useNavigation } from "@react-navigation/native";
import { ArrowLeftToLine, Bookmark } from "lucide-react-native";
import React from "react";

const SavedResources = () => {
  const navigation = useNavigation();

  const savedItems = [
    {
      id: 1,
      title: "Coalition to Abolish Slavery and Trafficking (CAST)",
      description: "Description",
    },
    {
      id: 2,
      title: "Coalition to Abolish Slavery and Trafficking (CAST)",
      description: "Description",
    },
    {
      id: 3,
      title: "Coalition to Abolish Slavery and Trafficking (CAST)",
      description: "Description",
    },
    {
      id: 4,
      title: "Coalition to Abolish Slavery and Trafficking (CAST)",
      description: "Description",
    },
  ];

  return (
    <Box className="bg-black flex-1 px-4 pt-12">
      <HStack className="items-center m-3">
        <Pressable
          onPress={() => navigation.goBack()}
          hitSlop={20}
          className="flex-row items-center"
        >
          <Icon as={ArrowLeftToLine} size="md" className="text-white mr-2" />
          <Text className="text-white font-lg">Home</Text>
        </Pressable>
      </HStack>

      <Heading className="text-white text-xl m-3">
        Saved Resources ({savedItems.length})
      </Heading>
      <VStack className="flex flex-col space-y-3">
        {savedItems.map((item, i) => (
          <Card key={i} size="md" variant="elevated" className="m-3">
            <HStack className="justify-between items-start">
              <Heading size="md" className="mb-1">
                {item.title}
              </Heading>
              <Icon className="text-typography-500" as={Bookmark} />
            </HStack>
            <Text size="sm">{item.description}</Text>
          </Card>
        ))}
      </VStack>
    </Box>
  );
};

export default SavedResources;
