import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { Button, ButtonText } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import { useAuth } from "@/hooks/AuthContext";
import { Link, useRouter } from "expo-router";
import { SafeAreaView, View, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import UserService from "@/lib/services/user-service";
import { useEffect, useState } from "react";
import IncidentGroup from "./components/incident_group";
import { UserRole } from "@/lib/types/user";

export default function Home() {
  const router = useRouter();
  const { user } = useAuth();
  const [userName, setUserName] = useState("");
  const userService = new UserService();
  const clientCaseId = "019f68a5-3f34-4ced-97a9-42f7026ff744";

  useEffect(() => {
    if (!user?.role) {
      router.replace("/sign-in");
      return;
    }
  }, [user]);

  const isClient = user?.role === UserRole.CLIENT;
  console.log('Current user:', user);
  console.log('Is client?', isClient);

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
      tags: ["Addicted to substance", "Have no where to stay", "Have no one to talk to"]
    },
    {
      date: "February 12, 2025",
      tags: ["Follow-up with legal aid or case applications", "Need food", "Have no where to stay"]
    },
    {
      date: "January 3, 2025",
      tags: ["Need legal assistance", "Need transportation"]
    }
  ];

  const baseRoute = isClient ? "/client" : "/case-manager";

  return (
    <SafeAreaView className="bg-neutral-900 flex-1">
      {user?.role ? (
        <>
          <ScrollView>
            <Box className="p-6">
              <Text className="text-3xl text-white mb-2">Welcome back,</Text>
              <Text className="text-2xl text-cyan-500 mb-8">{userName}</Text>

              <Text className="text-xl text-white mb-4">My Account</Text>
              
              <View className="flex-row justify-between mb-8">
                <TouchableOpacity 
                  className="bg-neutral-800 rounded-xl p-6 items-center w-[32%]"
                  onPress={() => router.push("/profile")}
                >
                  <Image 
                    source={require("@/assets/images/profile-icon.png")} 
                    className="w-12 h-12 mb-2"
                  />
                  <Text className="text-white">Profile</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  className="bg-neutral-800 rounded-xl p-6 items-center w-[32%]"
                  onPress={() => {
                    const route = isClient ? "/client/messaging" : "/case-manager/messaging";
                    router.push(`${route}/${clientCaseId}`);
                  }}
                >
                  <Image 
                    source={require("@/assets/images/messages-icon.png")} 
                    className="w-12 h-12 mb-2"
                  />
                  <Text className="text-white">Messages</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  className="bg-neutral-800 rounded-xl p-6 items-center w-[32%]"
                  onPress={() => router.push("/client/saved")}
                >
                  <Image 
                    source={require("@/assets/images/resources-icon.png")} 
                    className="w-12 h-12 mb-2"
                  />
                  <Text className="text-white">Resources</Text>
                </TouchableOpacity>
              </View>

              <Text className="text-xl text-white mb-4">All Incidents</Text>
              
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
            <TouchableOpacity
              style={styles.fab}
              onPress={() => router.push("/client/incident")}
            >
              <Image 
                source={require("@/assets/images/report-button.png")}
                style={styles.fabImage}
                resizeMode="contain"
              />
            </TouchableOpacity>
          )}
        </>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    width: 64,
    height: 64,
    right: 20,
    bottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabImage: {
    width: '100%',
    height: '100%',
  }
}); 