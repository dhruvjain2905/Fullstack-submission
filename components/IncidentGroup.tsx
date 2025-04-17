import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { ChevronRight } from "lucide-react-native";
import { View, TouchableOpacity, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { Resource } from "@/lib/types/resource";
import SituationService from "@/lib/services/situation-service";
import ResourceService from "@/lib/services/resource-service";
import { useEffect, useState } from "react";

interface IncidentGroupProps {
  date: string;
  tags: string[];
}

export default function IncidentGroup({ date, tags }: IncidentGroupProps) {
  const router = useRouter();
  const situationService = new SituationService();
  const resourceService = new ResourceService();
  const [resources, setResources] = useState<Resource[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchResources();
  }, [tags]);

  const fetchResources = async () => {
    try {
      setIsLoading(true);

      // Step 1: Get situation IDs for each tag
      const situations = await Promise.all(
        tags.map(tag => situationService.getSituationIdByTitle(tag))
      );

      // Step 2: Get situation-resource relationships for each situation
      const situationResourcesArrays = await Promise.all(
        situations.map(situation => 
          resourceService.getResourcesBySituationId(situation.id)
        )
      );

      // Step 3: Extract all resource IDs from the relationships
      const allResourceIds = situationResourcesArrays
        .flat()
        .map(sr => sr.resource_id);
      
      // Remove duplicates
      const uniqueResourceIds = [...new Set(allResourceIds)];

      // Step 4: Get the actual resource objects for each ID
      const actualResources = await Promise.all(
        uniqueResourceIds.map(resourceId => 
          resourceService.getResourceById(resourceId)
        )
      );

      setResources(actualResources);
    } catch (error) {
      console.error('Error fetching resources:', error);
      setResources([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePress = () => {
    console.log('Navigating with:', {
      date,
      tags,
      resourceCount: resources.length,
      resources: resources
    });

    router.push({
      pathname: "/(authenticated)/incident/view",
      params: {
        date,
        tags: JSON.stringify(tags),
        resources: JSON.stringify(resources)
      },
    });
  };

  return (
    <TouchableOpacity 
      onPress={handlePress} 
      className="mb-4 w-full"
      activeOpacity={0.7}
    >
      <Box className="bg-neutral-800 rounded-xl p-4 w-full">
        <Box className="flex-row justify-between items-center mb-4">
          <Text className="text-white text-xl">{date}</Text>
          <Box className="flex-row items-center">
            {isLoading && (
              <ActivityIndicator size="small" color="#fff" style={{ marginRight: 8 }} />
            )}
            <ChevronRight color="white" size={24} />
          </Box>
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
    </TouchableOpacity>
  );
}
