import { Box } from "@/components/ui/box";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/hooks/AuthContext";
import { supabase } from "@/lib/supabase";
import IncidentReportPage from "@/templates/incident-report-page";
import { cn } from "@gluestack-ui/nativewind-utils/cn";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";

interface Step {
  id: string;
  title: string;
}

interface Situation {
  id: number;
  title: string;
}

const steps: Step[] = [
  { id: "1", title: "Contacting your case manager" },
  { id: "2", title: "Contacting emergency contacts" },
  { id: "3", title: "Gathering resources for you" },
];

export default function CreatePage() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { user } = useAuth();
  const [activeStep, setActiveStep] = useState(0);
  const [caseId, setCaseId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Parse the selected situations from params
  const selectedSituationsParam = params.selectedSituations as string;
  const selectedSituations: Situation[] = selectedSituationsParam
    ? JSON.parse(selectedSituationsParam)
    : [];

  // Function to create incident case in Supabase with situation information
  const createIncident = async (): Promise<string | null> => {
    try {
      // First try to get the client's assigned case manager
      const { data: clientCaseManagers, error: managerError } = await supabase
        .from("client_case_managers")
        .select("case_manager_id")
        .eq("client_id", user.id)
        .limit(1);

      if (managerError) throw managerError;

      let caseManagerId =
        clientCaseManagers && clientCaseManagers.length > 0
          ? clientCaseManagers[0].case_manager_id
          : null;

      // If no case manager is assigned, find one
      if (!caseManagerId) {
        const { data: roles } = await supabase
          .from("users")
          .select("role")
          .limit(10);

        console.log(
          "Available roles:",
          roles?.map((r) => r.role)
        );

        const caseManagerRoleValue = "CASE_MANAGER";

        const { data: caseManagers, error: cmError } = await supabase
          .from("users")
          .select("id")
          .eq("role", caseManagerRoleValue)
          .limit(1);

        if (cmError) {
          console.error("Error fetching case managers:", cmError);
          throw cmError;
        }

        console.log("Found case managers:", caseManagers);

        if (!caseManagers || caseManagers.length === 0) {
          throw new Error("No case manager available");
        }

        // Use the first available case manager
        caseManagerId = caseManagers[0].id;

        // Create relationship in client_case_managers
        const { error: relationError } = await supabase
          .from("client_case_managers")
          .insert({
            client_id: user.id,
            case_manager_id: caseManagerId,
          });

        if (relationError) {
          console.error(
            "Error creating client-case manager relationship:",
            relationError
          );
          throw relationError;
        }
      }

      // Now create the case with the case manager ID
      console.log("Creating case with case manager ID:", caseManagerId);
      const { data: caseData, error: caseError } = await supabase
        .from("cases")
        .insert({
          client_id: user.id,
          case_manager_id: caseManagerId,
          status: "OPEN",
          created_at: new Date().toISOString(),
        })
        .select();

      if (caseError) {
        console.error("Error creating case:", caseError);
        throw caseError;
      }

      if (!caseData || caseData.length === 0) {
        throw new Error("Failed to create case");
      }

      // After creating the case, add each situation as a case_situation relationship
      if (selectedSituations.length > 0) {
        const caseSituations = selectedSituations.map((situation) => ({
          case_id: caseData[0].id,
          situation_id: situation.id,
        }));

        const { error: situationError } = await supabase
          .from("case_situations")
          .insert(caseSituations);

        if (situationError) {
          console.error("Error adding situations to case:", situationError);
        }
      }

      console.log("Case created successfully:", caseData[0]);
      setCaseId(caseData[0].id);
      return caseData[0].id;
    } catch (err: any) {
      console.error("Error creating incident:", err);
      setError(err.message);
      return null;
    }
  };

  // Function to handle step 1: Contact case manager
  const contactCaseManager = async (caseId: string): Promise<boolean> => {
    try {
      // Get the case's case manager ID
      const { data: caseData, error: caseError } = await supabase
        .from("cases")
        .select("case_manager_id")
        .eq("id", caseId)
        .single();

      if (caseError) throw caseError;

      const caseManagerId = caseData?.case_manager_id;

      if (!caseManagerId) {
        throw new Error("No case manager associated with this case");
      }

      // Create a message with situation details
      const situationTitles = selectedSituations.map((s) => s.title).join(", ");

      // Record a message in the messages table
      const { error } = await supabase.from("messages").insert({
        sender_user_id: user.id,
        recipient_user_id: caseManagerId,
        content: `New incident case created: ${caseId}. Situations: ${situationTitles}. Client needs assistance.`,
      });

      if (error) throw error;
      return true;
    } catch (err: any) {
      console.error("Error contacting case manager:", err);
      return false;
    }
  };

  // Function to handle step 2: Contact emergency contacts
  const contactEmergencyContacts = async (): Promise<boolean> => {
    try {
      // Get emergency contacts for the user
      const { data: contacts, error } = await supabase
        .from("emergency_contacts")
        .select("*")
        .eq("user_id", user.id);

      if (error) throw error;

      // send notifications to these contacts
      return true;
    } catch (err: any) {
      console.error("Error contacting emergency contacts:", err);
      return false;
    }
  };

  // Process all incident steps with visual indicators
  const processIncidentSteps = async (caseId: string): Promise<void> => {
    try {
      // Step 1: Contacting case manager
      setActiveStep(0);
      await contactCaseManager(caseId);
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Step 2: Contacting emergency contacts
      setActiveStep(1);
      await contactEmergencyContacts();
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Step 3: Gathering resources
      setActiveStep(2);
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Navigate to the incident view page
      router.dismissTo("/client/home");
      router.push(`/incident/view?id=${caseId}`);
    } catch (err: any) {
      console.error("Error processing incident steps:", err);
      setError(err.message);

      setTimeout(() => {
        router.dismissTo("/client/home");
      }, 3000);
    }
  };

  useEffect(() => {
    const handleIncidentCreation = async () => {
      console.log("Selected situations:", selectedSituations);
      const id = await createIncident();
      if (id) {
        await processIncidentSteps(id);
      } else {
        setTimeout(() => {
          router.dismissTo("/client/home");
        }, 3000);
      }
    };

    if (user?.id) {
      handleIncidentCreation();
    }

    return () => {};
  }, [router, user?.id]);

  return (
    <IncidentReportPage
      overline="Help is on the way."
      title="Creating incident report..."
    >
      {error && (
        <Box className="mb-4 p-3 bg-red-500 rounded">
          <Text className="text-white">Error: {error}</Text>
        </Box>
      )}

      {/* Steps */}
      <Box className="flex flex-1 items-center justify-center">
        <Box className="w-56 flex">
          <Box className="flex flex-col">
            {steps.map((step, index) => {
              const isActive = index === activeStep;
              const isCompleted = index < activeStep;
              const isLast = index === steps.length - 1;

              return (
                <Box key={step.id} className="w-full">
                  <HStack space="md" className="flex items-center w-full">
                    <Box
                      className={cn(
                        "flex items-center justify-center w-6 h-6 rounded-full",
                        isActive || isCompleted ? "bg-sky-500" : "bg-gray-600"
                      )}
                    >
                      {isCompleted && (
                        <Text className="text-white text-xs">✓</Text>
                      )}
                    </Box>
                    <View
                      className={cn(
                        "flex-1",
                        isActive ? "text-white" : "text-gray-400"
                      )}
                    >
                      <Text className="text-lg font-medium leading-1">
                        {step.title}
                      </Text>
                    </View>
                  </HStack>
                  {!isLast && (
                    <Box className="ml-3">
                      <Box className="w-[2px] h-24 bg-gray-600 -ml-px" />
                    </Box>
                  )}
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>
    </IncidentReportPage>
  );
}