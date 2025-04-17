import { Avatar } from "@/components/Avatar";
import { ThemedView } from "@/components/ThemedView";
import { Box } from "@/components/ui/box";
import { Spinner } from "@/components/ui/spinner";
import { Text } from "@/components/ui/text";
import { Textarea, TextareaInput } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/AuthContext";
import CaseService from "@/lib/services/case-service";
import MessageService from "@/lib/services/message-service";
import UserService from "@/lib/services/user-service";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useQuery } from "@tanstack/react-query";
import { router, Stack } from "expo-router";
import { DateTime } from "luxon";
import { useState } from "react";
import { ScrollView, TouchableOpacity } from "react-native";

export default function AllClientsPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const caseManagerId = user.id;
  const userService = new UserService();
  const caseService = new CaseService();
  const messageService = new MessageService();

  // Get clients for the case manager
  const {
    data: clients,
    isLoading: clientsLoading,
    error: clientsError,
  } = useQuery({
    queryKey: ["clients", caseManagerId],
    queryFn: async () => {
      const clients = await userService.getClientsForCaseManager(caseManagerId);
      return Promise.all(
        clients.map(async (client) => {
          const user = await userService.getUserById(client.id);
          const latestMessage = await messageService.getLatestMessage(
            client.id,
            caseManagerId
          );

          return {
            ...client,
            first_name: user.first_name,
            last_name: user.last_name,
            latestMessage: latestMessage || null,
          };
        })
      );
    },
  });

  // Function to format message time:
  // If the message was sent today, display the time
  // If it was sent yesterday, display "Yesterday"
  // Otherwise display the date

  const formatMessageTime = (sentAt: string) => {
    //Convert UTC time (that's what is in supabase) to Los Angeles time using Luxon
    const messageDate = DateTime.fromISO(sentAt, { zone: "utc" }).setZone(
      "America/Los_Angeles"
    );
    const now = DateTime.now().setZone("America/Los_Angeles");

    if (messageDate.hasSame(now, "day")) {
      return messageDate.toFormat("h:mm a"); // Show time if today
    } else if (messageDate.hasSame(now.minus({ days: 1 }), "day")) {
      return "Yesterday";
    } else {
      return messageDate.toFormat("MM/dd/yyyy"); // Show formatted date for earlier messages
    }
  };

  return (
    <ThemedView>
      <Stack.Screen options={{ title: "Messages" }} />
      <Box className="h-full w-full">
        <Box className="flex flex-row justify-between bg-zinc-800 p-8 pt-12 items-center">
          <Text className="text-xl font-semibold">Messages</Text>
        </Box>
        <Box className="bg-zinc-900 flex flex-grow p-8 flex-col gap-8">
          {/* Search bar */}
          <Box className="bg-zinc-950 flex flex-row w-full items-center rounded-lg">
            <AntDesign name="search1" size={16} color="gray" className="p-4" />
            <Textarea className="flex-1 h-full border-0 py-1">
              <TextareaInput
                placeholder="Search by name"
                value={search}
                onChangeText={setSearch}
              />
            </Textarea>
          </Box>

          {/* Show spinner while any data is loading */}
          {clientsLoading ? (
            <Box
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Spinner size="small" />
            </Box>
          ) : (
            <ScrollView style={{ width: "100%" }}>
              <Box style={{ gap: 16, flexDirection: "column" }}>
                {clients &&
                  clients
                    .filter((client) => {
                      if (!search) return true;

                      const fullName =
                        `${client.first_name} ${client.last_name}`.toLowerCase();
                      return fullName.includes(search.toLowerCase());
                    })
                    .map((client) => (
                      <TouchableOpacity
                        onPress={() => {
                          router.push(`./messaging/${client.id}`);
                        }}
                        key={client.id}
                      >
                        <Box
                          style={{
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 12,
                            width: "100%",
                            height: 56,
                          }}
                        >
                          <Avatar
                            firstName={client.first_name}
                            lastName={client.last_name}
                            size={48}
                          />
                          <Box style={{ flex: 1, flexDirection: "column" }}>
                            <Box
                              style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                width: "100%",
                              }}
                            >
                              <Text
                                style={{
                                  color: "white",
                                  fontSize: 16,
                                }}
                              >
                                {client.first_name} {client.last_name}
                              </Text>
                              <Text
                                style={{
                                  color: "#737373",
                                  fontSize: 10,
                                }}
                              >
                                {client.latestMessage &&
                                  formatMessageTime(
                                    client.latestMessage.sent_at
                                  )}
                              </Text>
                            </Box>

                            <Text
                              style={{
                                color: "#737373",
                                fontSize: 14,
                              }}
                            >
                              {client.latestMessage
                                ? client.latestMessage.content
                                : "No messages"}
                            </Text>
                          </Box>
                        </Box>
                      </TouchableOpacity>
                    ))}
              </Box>
            </ScrollView>
          )}
        </Box>
      </Box>
    </ThemedView>
  );
}
