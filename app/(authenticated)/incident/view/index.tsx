// import { Resource } from "@/lib/types/resource";
// import InterfaceTemplate from "@/templates/incident-view";
// import { useLocalSearchParams } from "expo-router";

// export default function IncidentView() {
//   const params = useLocalSearchParams();
//   const { date, tags, resources } = params;

//   // Add error handling for parsing tags
//   let parsedTags: string[] = [];
//   try {
//     parsedTags = tags ? JSON.parse(tags as string) : [];
//   } catch (error) {
//     console.error("Error parsing tags:", error);
//   }

//   // Add error handling for parsing resources
//   let parsedResources: Resource[] = [];
//   try {
//     parsedResources = resources ? JSON.parse(resources as string) : [];
//   } catch (error) {
//     console.error("Error parsing resources:", error);
//   }

//   return (
//     <InterfaceTemplate
//       date={date as string}
//       tags={parsedTags}
//       resources={parsedResources}
//     />
//   );
// }


import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { Resource } from "@/lib/types/resource";
import { supabase } from "@/lib/supabase";
import InterfaceTemplate from "@/templates/incident-view";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";

interface Situation {
  id: number;
  title: string;
}

interface Case {
  id: string;
  client_id: string;
  case_manager_id: string;
  status: string;
  created_at: string;
  updated_at: string;
  situations: Situation[];
}

export default function IncidentView() {
  const params = useLocalSearchParams();
  const { id } = params;
  const [isLoading, setIsLoading] = useState(true);
  const [caseData, setCaseData] = useState<Case | null>(null);
  const [situations, setSituations] = useState<Situation[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCaseData = async () => {
      if (!id) {
        setError("No case ID provided");
        setIsLoading(false);
        return;
      }

      try {
        // Fetch the case data
        const { data: caseData, error: caseError } = await supabase
          .from("cases")
          .select("*")
          .eq("id", id)
          .single();

        if (caseError) throw caseError;

        setCaseData(caseData);

        // Fetch the related situations using the case_situations junction table
        const { data: caseSituations, error: situationsError } = await supabase
          .from("case_situations")
          .select("situation_id")
          .eq("case_id", id);

        if (situationsError) throw situationsError;

        if (caseSituations && caseSituations.length > 0) {
          // Get all the situation IDs
          const situationIds = caseSituations.map((cs) => cs.situation_id);

          // Fetch the actual situation data
          const { data: situationsData, error: situationsDataError } =
            await supabase
              .from("situations")
              .select("*")
              .in("id", situationIds);

          if (situationsDataError) throw situationsDataError;

          setSituations(situationsData || []);
        }

        // You could also fetch related resources here if you have them
        // For example:
        const { data: resourcesData, error: resourcesError } = await supabase
          .from("resources")
          .select("*")
          .limit(5); // Or use some criteria to fetch relevant resources

        if (resourcesError) throw resourcesError;

        setResources(resourcesData || []);
      } catch (err: any) {
        console.error("Error fetching case data:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCaseData();
  }, [id]);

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
        <Text className="text-red-500">Error: {error}</Text>
      </Box>
    );
  }

  if (!caseData) {
    return (
      <Box className="flex-1 items-center justify-center">
        <Text>No case data found</Text>
      </Box>
    );
  }

  return (
    <InterfaceTemplate
      date={caseData.created_at}
      tags={situations.map((s) => s.title)}
      resources={resources}
      status={caseData.status}
      caseId={caseData.id}
    />
  );
}
