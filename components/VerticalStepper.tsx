"use client";

import { cn } from "@gluestack-ui/nativewind-utils/cn";
import { View } from "react-native";
import { Box } from "./ui/box";
import { HStack } from "./ui/hstack";
import { Text } from "./ui/text";

type Step = {
  id: string;
  title: string;
  isActive?: boolean;
  isCompleted?: boolean;
};

interface VerticalStepperProps {
  steps?: Step[];
  activeStep?: number;
  className?: string;
}

export default function VerticalStepper({
  steps = [
    { id: "1", title: "Contacting your case manager" },
    { id: "2", title: "Contacting your emergency contacts" },
    { id: "3", title: "Gathering resources for you" },
  ],
  activeStep = 0,
  className,
}: VerticalStepperProps) {
  return (
    <Box className={cn("flex flex-col", className)}>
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
  );
}
