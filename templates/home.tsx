import IncidentGroup from "@/components/IncidentGroup";
import ReportButton from "@/components/ReportButton";
import { ThemedView } from "@/components/ThemedView";
import { Box } from "@/components/ui/box";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { Stack, useRouter } from "expo-router";
import React from "react";
import { ScrollView, TouchableOpacity, View, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface HomeTemplateProps {
  userName: string;
  isCaseManager: boolean;
  incidents: Array<{
    date: string;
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
            <Text className="text-4xl text-white mb-2">Welcome back,</Text>
            <Text className="text-3xl text-cyan-500 mb-12">{userName}</Text>

            <Text className="text-2xl text-white mb-6">My Account</Text>

            <View className="flex-row justify-between mb-12">
              <TouchableOpacity
                className="bg-neutral-800 rounded-3xl p-4 items-center w-[28%]"
                onPress={() => router.push("../profile")}
              >
                <Image
                  source={require("@/assets/images/profile-icon.png")}
                  className="w-12 h-12 mb-1"
                />
                <Text className="text-white text-base">Profile</Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="bg-neutral-800 rounded-3xl p-4 items-center w-[28%]"
                onPress={() => router.push(`./messaging`)}
              >
                <Image
                  source={require("@/assets/images/messages-icon.png")}
                  className="w-12 h-12 mb-1"
                />
                <Text className="text-white text-base" numberOfLines={1}>
                  Messages
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="bg-neutral-800 rounded-3xl p-4 items-center w-[28%]"
                onPress={() =>
                  router.push(
                    isCaseManager ? "/case-manager/clients" : "/client/saved"
                  )
                }
              >
                <Image
                  source={require("@/assets/images/resources-icon.png")}
                  className="w-12 h-12 mb-1"
                />
                <Text className="text-white text-base" numberOfLines={1}>
                  {isCaseManager ? "Clients" : "Resources"}
                </Text>
              </TouchableOpacity>
            </View>

            <Text className="text-2xl text-white mb-6">All Incidents</Text>

            {isLoading ? (
              <Box className="flex items-center justify-center py-8">
                <ActivityIndicator size="large" color="#06b6d4" />
              </Box>
            ) : (
              incidents.map((incident, index) => (
                <IncidentGroup
                  key={index}
                  date={incident.date}
                  tags={incident.tags}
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
