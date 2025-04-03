import ReportButton from "@/components/ReportButton";
import { Box } from "@/components/ui/box";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/hooks/AuthContext";
import UserService from "@/lib/services/user-service";
import { UserRole } from "@/lib/types/user";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ScrollView, TouchableOpacity, View } from "react-native";
import IncidentGroup from "../../components/IncidentGroup";

export default function Home() {
  const router = useRouter();
  const { user } = useAuth();
  const [userName, setUserName] = useState("");
  const userService = new UserService();
  const clientCaseId = "019f68a5-3f34-4ced-97a9-42f7026ff744";

  useEffect(() => {
    const checkUser = async () => {
      if (!user || !user.role) {
        console.log("No user or role, redirecting to sign-in");
        await router.replace("/sign-in");
        return;
      }
    };

    checkUser();
  }, [user]);

  const isClient = user?.role === UserRole.CLIENT;
  console.log("Current user:", user);
  console.log("Is client?", isClient);

  useEffect(() => {
    const fetchUserName = async () => {
      try {
        const userData = await userService.getUserById(user?.id || "");
        setUserName(`${userData.first_name} ${userData.last_name}`);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    if (user?.id) {
      fetchUserName();
    }
  }, [user?.id]);

  const incidents = [
    {
      date: "Most Recent",
      tags: [
        "Addicted to substance",
        "Have no where to stay",
        "Have no one to talk to",
      ],
    },
    {
      date: "February 12, 2025",
      tags: [
        "Follow-up with legal aid or case applications",
        "Need food",
        "Have no where to stay",
      ],
    },
    {
      date: "January 3, 2025",
      tags: ["Need legal assistance", "Need transportation"],
    },
    {
      date: "January 3, 2025",
      tags: ["Need legal assistance", "Need transportation"],
    },
    {
      date: "January 3, 2025",
      tags: ["Need legal assistance", "Need transportation"],
    },
    {
      date: "January 3, 2025",
      tags: ["Need legal assistance", "Need transportation"],
    },
  ];

  const baseRoute = isClient ? "/client" : "/case-manager";

  return (
    <View className="bg-neutral-900 flex-1">
      {user?.role ? (
        <>
          <ScrollView contentInsetAdjustmentBehavior="automatic">
            <Box className="p-6">
              <Text className="text-4xl text-white mb-2">Welcome back,</Text>
              <Text className="text-3xl text-cyan-500 mb-12">{userName}</Text>

              <Text className="text-2xl text-white mb-6">My Account</Text>

              <View className="flex-row justify-between mb-12">
                <TouchableOpacity
                  className="bg-neutral-800 rounded-3xl p-4 items-center w-[28%]"
                  onPress={() => router.push("/client/profile")}
                >
                  <Image
                    source={require("@/assets/images/profile-icon.png")}
                    className="w-12 h-12 mb-1"
                  />
                  <Text className="text-white text-base">Profile</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  className="bg-neutral-800 rounded-3xl p-4 items-center w-[28%]"
                  onPress={() => {
                    const route = isClient
                      ? "/client/messaging"
                      : "/case-manager/messaging";
                    router.push(`${route}/${clientCaseId}`);
                  }}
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
                  onPress={() => router.push("/client/saved")}
                >
                  <Image
                    source={require("@/assets/images/resources-icon.png")}
                    className="w-12 h-12 mb-1"
                  />
                  <Text className="text-white text-base" numberOfLines={1}>
                    Resources
                  </Text>
                </TouchableOpacity>
              </View>

              <Text className="text-2xl text-white mb-6">All Incidents</Text>

              {incidents.map((incident, index) => (
                <IncidentGroup
                  key={index}
                  date={incident.date}
                  tags={incident.tags}
                />
              ))}
            </Box>
          </ScrollView>

          {/* FAB - only show for clients */}
          {isClient && (
            <ReportButton onClick={() => router.push("/client/incident")} />
          )}
        </>
      ) : null}
    </View>
  );
}
