import { Box } from "@/components/ui/box";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import IncidentReportPage from "@/templates/incident-report-page";
import { cn } from "@gluestack-ui/nativewind-utils/cn";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";

const steps = [
  { id: "1", title: "Contacting your case manager" },
  { id: "2", title: "Contacting your emergency contacts" },
  { id: "3", title: "Gathering resources for you" },
];

export default function CreatePage() {
  const router = useRouter();

  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    // Simulate a 5-second delay before navigating to the next page
    const timer = setTimeout(() => {
      router.dismissTo("/client/home");
      router.push("/incident/view");
    }, 300000000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <IncidentReportPage
      overline="Help is on the way."
      title="Creating incident report..."
    >
      {/* Steps */}
      <Box className="flex flex-1 items-center justify-center">
        <Box className="w-56 flex">
          <Box className={"flex flex-col"}>
            {steps.map((step, index) => {
              const isActive = index === activeStep;
              const isCompleted = index < activeStep;
              const isLast = index === steps.length - 1;

              return (
                <Box key={step.id} className="w-full">
                  <HStack space={"md"} className="flex items-center w-full">
                    <Box
                      className={cn(
                        "flex items-center justify-center w-6 h-6 rounded-full",
                        isActive || isCompleted ? "bg-sky-500" : "bg-gray-600"
                      )}
                    ></Box>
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
