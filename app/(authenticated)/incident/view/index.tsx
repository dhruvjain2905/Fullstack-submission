import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/hooks/AuthContext";
import { supabase } from "@/lib/supabase";
import { Resource } from "@/lib/types/resource";
import InterfaceTemplate from "@/templates/incident-view";
import { useQuery } from "@tanstack/react-query";
import { useLocalSearchParams } from "expo-router";

export default function IncidentView() {
  const { id, isCaseManager } = useLocalSearchParams();

  const { user } = useAuth();

  const {
    data: caseDataWithTags,
    isLoading: isCaseLoading,
    error: caseError,
  } = useQuery({
    queryKey: ["case", id],
    queryFn: async () => {
      const { data: caseRow, error: caseError } = await supabase
        .from("cases")
        .select("*")
        .eq("id", id)
        .single();

      if (caseError) throw caseError;

      const { data: caseSituations, error: caseSituationsError } =
        await supabase
          .from("case_situations")
          .select("situation_id")
          .eq("case_id", id);

      if (caseSituationsError) throw caseSituationsError;

      const situationIds = caseSituations.map((cs) => cs.situation_id);

      const { data: situations, error: situationsError } = await supabase
        .from("situations")
        .select("title")
        .in("id", situationIds);

      if (situationsError) throw situationsError;

      const tags = situations.map((s) => s.title);

      return {
        caseDetails: caseRow,
        tags,
      };
    },
    enabled: !!id,
  });

  const {
    data: resources,
    isLoading: isResourcesLoading,
    error: resourcesError,
  } = useQuery({
    queryKey: ["resources", "incident", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("resources")
        .select("*")
        .limit(5);

      if (error) throw error;
      return data as Resource[];
    },
    enabled: !!id,
  });

  const isLoading = isCaseLoading || isResourcesLoading;
  const error = caseError || resourcesError;

  if (isLoading) {
    return (
      <Box className="flex-1 items-center justify-center">
        <Text>Loading case data...</Text>
      </Box>
    );
  }

  if (error) {
    return (
      <Box className="flex-1 items-center justify-center">
        <Text className="text-red-500">Error: {error.message}</Text>
      </Box>
    );
  }

  if (!caseDataWithTags?.caseDetails) {
    return (
      <Box className="flex-1 items-center justify-center">
        <Text>No case data found</Text>
      </Box>
    );
  }

  return (
    <InterfaceTemplate
      caseDetails={caseDataWithTags.caseDetails}
      tags={caseDataWithTags.tags}
      resources={resources || []}
      isCaseManager={isCaseManager === "true"}
    />
  );
}
