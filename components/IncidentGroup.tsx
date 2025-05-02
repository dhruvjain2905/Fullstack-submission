import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { Icon } from "@/components/ui/icon";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import ResourceService from "@/lib/services/resource-service";
import SituationService from "@/lib/services/situation-service";
import { CaseStatus } from "@/lib/types/case";
import UserService from "@/lib/services/user-service";
import { Case } from "@/lib/types/case";
import { Resource } from "@/lib/types/resource";
import { useRouter } from "expo-router";
import { ChevronRight } from "lucide-react-native";
import { DateTime } from "luxon";
import { useEffect, useState } from "react";
import { ActivityIndicator, TouchableOpacity, View } from "react-native";
import { useAuth } from "@/hooks/AuthContext";

interface IncidentGroupProps {
  caseDetails: Case;
  tags: string[];
  isCaseManager?: boolean;
}

export default function IncidentGroup({
  caseDetails,
  tags,
  isCaseManager = false,
}: IncidentGroupProps) {
  const router = useRouter();
  const situationService = new SituationService();
  const resourceService = new ResourceService();
  const userService = new UserService();

  const [resources, setResources] = useState<Resource[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [name, setName] = useState<string>("");
  const [status, setStatus] = useState<CaseStatus>();


  useEffect(() => {
    fetchResources();
  }, [tags]);

  useEffect(() => {
    fetchName();
  }, [caseDetails.client_id]);

  useEffect(() => {
    fetchStatus();
  }, [caseDetails.status]);


  const fetchStatus = async () => {

    try{
      
      setIsLoading(true);
      const actualStatus = caseDetails.status
      setStatus(actualStatus)

  
    } catch (error) {
      console.error("Error fetching status:" , error);
      setStatus(CaseStatus.OPEN);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchName = async () => {
    try {
      setIsLoading(true);

      // Step 1: Get situation IDs for each tag
      const clientID = caseDetails.client_id;
      const clientDetails = userService.getUserById(clientID);
      const actualName = `${(await clientDetails).first_name} ${(await clientDetails).last_name}`;
      setName(actualName);
    } catch (error) {
      console.error("Error fetching name:", error);
      setName("");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchResources = async () => {
    try {
      setIsLoading(true);

      // Step 1: Get situation IDs for each tag
      const situations = await Promise.all(
        tags.map((tag) => situationService.getSituationIdByTitle(tag))
      );

      // Step 2: Get situation-resource relationships for each situation
      const situationResourcesArrays = await Promise.all(
        situations.map((situation) =>
          resourceService.getResourcesBySituationId(situation.id)
        )
      );

      // Step 3: Extract all resource IDs from the relationships
      const allResourceIds = situationResourcesArrays
        .flat()
        .map((sr) => sr.resource_id);

      // Remove duplicates
      const uniqueResourceIds = [...new Set(allResourceIds)];

      // Step 4: Get the actual resource objects for each ID
      const actualResources = await Promise.all(
        uniqueResourceIds.map((resourceId) =>
          resourceService.getResourceById(resourceId)
        )
      );

      setResources(actualResources);
    } catch (error) {
      console.error("Error fetching resources:", error);
      setResources([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePress = () => {
    router.push({
      pathname: "/(authenticated)/incident/view",
      params: {
        id: caseDetails.id,
        isCaseManager: String(isCaseManager),
      },
    });
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      className="mb-4 w-full"
      activeOpacity={0.7}
    >
      <Box className="bg-neutral-800 rounded-xl p-4 w-full border border-neutral-700">

      <View className="mb-5">
        <HStack className="justify-between items-center">
              <VStack className="gap-2">
                <HStack className="bg-background-Gray1 items-center rounded-xl px-2 py-0.5 w-16 gap-1">
                  <Box
                    className = {`w-1 h-1 rounded-full ${ status === CaseStatus.OPEN ? 
                      "bg-green-500": 
                      status === CaseStatus.CLOSED ? 
                      "bg-red-500" : 
                      "bg-yellow-500"}`}
                  />
                  <Text className="text-white text-xs font-normal">
                  {status === CaseStatus.OPEN ? "Open" : status === CaseStatus.CLOSED ? "Closed" : "Pending" }
                  </Text>
                </HStack>
                </VStack>
          </HStack>
          </View>

        <Box className="flex-row justify-between items-center mb-4">

          <Text className="text-white text-xl">
            {DateTime.fromISO(caseDetails.created_at, {
              zone: "utc",
            })
              .setZone(DateTime.local().zoneName)
              .toLocaleString(DateTime.DATE_FULL)}
          </Text>
          <Box className="flex-row items-center">
            {isLoading && (
              <ActivityIndicator
                size="small"
                color="#fff"
                style={{ marginRight: 8 }}
              />
            )}
            <ChevronRight color="white" size={24} />
          </Box>
        </Box>
        <View className="flex-row flex-wrap gap-2">
          {tags.map((tag, index) => (
            <Text
              key={index}
              className="bg-background-blueGray text-white px-3.5 py-1 rounded-full text-xs border border-border-tag font-normal"
            >
              {tag}
            </Text>
          ))}
        </View>

        <View className="mt-5 pl-2">
          {isCaseManager && <Text>{name}</Text>}
        </View>
      </Box>
    </TouchableOpacity>
  );
}
