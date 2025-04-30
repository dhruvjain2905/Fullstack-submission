import { Box } from "@/components/ui/box";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/hooks/AuthContext";
import { supabase } from "@/lib/supabase";
import IncidentReportPage from "@/templates/incident-report-page";
import { cn } from "@gluestack-ui/nativewind-utils/cn";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";

interface Situation {
  id: number;
  title: string;
}

const steps: string[] = [
  "Creating case with relevant information",
  "Contacting your case manager",
  "Gathering resources for you",
];

export default function CreatePage() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { user } = useAuth();
  const [activeStep, setActiveStep] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const selectedSituationsParam = params.selectedSituations as string;
  const selectedSituations: Situation[] = selectedSituationsParam
    ? JSON.parse(selectedSituationsParam)
    : [];

  const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

  const queryClient = useQueryClient();

  const createCaseMutation = useMutation({
    mutationFn: async () => {
      const { data: caseManagers, error: managerError } = await supabase
        .from("client_case_managers")
        .select("case_manager_id")
        .eq("client_id", user.id)
        .limit(1);

      if (managerError) throw managerError;

      const caseManagerId = caseManagers?.[0]?.case_manager_id ?? null;

      const { data: newCase, error: caseError } = await supabase
        .from("cases")
        .insert({
          client_id: user.id,
          case_manager_id: caseManagerId,
          status: "OPEN",
          created_at: new Date().toISOString(),
        })
        .select();

      if (caseError || !newCase?.[0])
        throw caseError ?? new Error("Failed to create case");

      const caseId = newCase[0].id;

      if (selectedSituations.length > 0) {
        const caseSituations = selectedSituations.map((s) => ({
          case_id: caseId,
          situation_id: s.id,
        }));

        const { error: situationError } = await supabase
          .from("case_situations")
          .insert(caseSituations);

        if (situationError) throw situationError;
      }

      await delay(2000);

      return { caseId, caseManagerId };
    },
    onSuccess: async ({ caseId, caseManagerId }) => {
      try {
        // Invalidate any cached queries that depend on cases
        queryClient.invalidateQueries({ queryKey: ["cases"] });
        queryClient.invalidateQueries({ queryKey: ["case_situations"] });

        // Step 2: Contact case manager
        setActiveStep(1);
        await Promise.all([
          (async () => {
            if (caseManagerId) {
              const titles = selectedSituations.map((s) => s.title).join(", ");
              await supabase.from("messages").insert({
                sender_user_id: user.id,
                recipient_user_id: caseManagerId,
                content: `New incident case created: ${caseId}. Situations: ${titles}. Client needs assistance.`,
              });
            }
          })(),
          delay(2000),
        ]);
        setActiveStep(2);

        // Step 3: Gathering resources
        await delay(2000);
        setActiveStep(3);

        await delay(1000);
        router.dismissTo("/client/home");
        router.push(`/incident/view?id=${caseId}`);
      } catch (err: any) {
        console.error("Error in step processing:", err);
        setError(err.message);
        setTimeout(() => router.dismissTo("/client/home"), 3000);
      }
    },
    onError: (err: any) => {
      console.error("Error creating case:", err);
      setError(err.message || "Error creating case");
      setTimeout(() => router.dismissTo("/client/home"), 3000);
    },
  });

  useEffect(() => {
    if (user?.id) {
      createCaseMutation.mutate(); // No async/await needed now
    }
  }, [user?.id]);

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

      <Box className="flex flex-1 items-center justify-center">
        <Box className="w-56 flex">
          <Box className="flex flex-col">
            {steps.map((step, index) => {
              const isActive = index === activeStep;
              const isCompleted = index < activeStep;
              const isLast = index === steps.length - 1;

              return (
                <Box key={index} className="w-full">
                  <HStack space="md" className="flex items-center w-full">
                    <Box
                      className={cn(
                        "flex items-center justify-center w-6 h-6 rounded-full transition-all",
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
                        {step}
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
