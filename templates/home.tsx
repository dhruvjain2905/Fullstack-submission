import ClientIcon from "@/assets/icons/client_icon.svg";
import MessagesIcon from "@/assets/icons/messages_icon.svg";
import ProfileIcon from "@/assets/icons/profile_icon.svg";
import ResourcesIcon from "@/assets/icons/resources_icon.svg";
import CircleButton from "@/components/CircleButton";
import IncidentGroup from "@/components/IncidentGroup";
import ReportButton from "@/components/ReportButton";
import { ThemedView } from "@/components/ThemedView";
import { Box } from "@/components/ui/box";
import { Grid, GridItem } from "@/components/ui/grid";
import { Text } from "@/components/ui/text";
import { Case } from "@/lib/types/case";
import { Stack, useRouter } from "expo-router";
import React from "react";
import { ActivityIndicator, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface HomeTemplateProps {
  userName: string;
  isCaseManager: boolean;
  incidents: Array<{
    caseDetails: Case;
    tags: string[];
  }>;
  isLoading?: boolean;
}

export default function HomeTemplate({
  userName,
  isCaseManager,
  incidents,
  isLoading = false,
}: HomeTemplateProps) {
  const router = useRouter();

  return (
    <ThemedView className="flex-1">
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView edges={["top"]}>
        <ScrollView className="size-full">
          <Box className="p-6 pt-12">
            <View className="w-full">
              <Text className="text-4xl font-semibold text-white mb-2">
                Welcome back,
              </Text>
              <Text className="text-4xl font-semibold text-primary mb-12">
                {userName}
              </Text>
            </View>

            <Text className="text-2xl text-white mb-6">My Account</Text>

            <Grid className="gap-6 mb-12" _extra={{ className: "grid-cols-3" }}>
              <GridItem _extra={{ className: "w-full" }}>
                <CircleButton
                  icon={ProfileIcon}
                  text="Profile"
                  onClick={() => router.push("../profile")}
                />
              </GridItem>
              <GridItem _extra={{ className: "w-full" }}>
                <CircleButton
                  icon={MessagesIcon}
                  text="Messages"
                  onClick={() => router.push("./messaging")}
                />
              </GridItem>
              <GridItem _extra={{ className: "w-full" }}>
                <CircleButton
                  icon={isCaseManager ? ClientIcon : ResourcesIcon}
                  text={isCaseManager ? "Clients" : "Resources"}
                  onClick={() =>
                    router.push(
                      isCaseManager ? "/case-manager/clients" : "/client/saved"
                    )
                  }
                />
              </GridItem>
            </Grid>

            <Text className="text-2xl text-white mb-6">All Incidents</Text>

            {isLoading ? (
              <Box className="flex items-center justify-center py-8">
                <ActivityIndicator size="large" color="#06b6d4" />
              </Box>
            ) : (
              incidents.map((incident, index) => (
                <IncidentGroup
                  key={index}
                  caseDetails={incident.caseDetails}
                  tags={incident.tags}
                  isCaseManager={isCaseManager}
                />
              ))
            )}
          </Box>
        </ScrollView>

        {/* FAB - only show for clients */}
        {!isCaseManager && (
          <ReportButton onClick={() => router.push("/incident/report")} />
        )}
      </SafeAreaView>
    </ThemedView>
  );
}
