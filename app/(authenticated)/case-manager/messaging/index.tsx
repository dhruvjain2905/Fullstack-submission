import { Avatar } from "@/components/Avatar";
import { ThemedView } from "@/components/ThemedView";
import { Box } from "@/components/ui/box";
import { Spinner } from "@/components/ui/spinner";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/hooks/AuthContext";
import MessageService from "@/lib/services/message-service";
import UserService from "@/lib/services/user-service";
import { supabase } from "@/lib/supabase";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { router, Stack } from "expo-router";
import { DateTime } from "luxon";
import { useEffect, useState } from "react";
import { TouchableOpacity } from "react-native";

export default function AllClientsPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const caseManagerId = user.id;
  const userService = new UserService();
  const messageService = new MessageService();

  const queryClient = useQueryClient();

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
          const unreadCount = await messageService.getUnreadCount(
            client.id,
            caseManagerId
          );

          return {
            ...client,
            first_name: user.first_name,
            last_name: user.last_name,
            latestMessage: latestMessage || null,
            unreadCount,
          };
        })
      );
    },
  });

  useEffect(() => {
    const invalidateQueries = () => {
      queryClient.invalidateQueries({ queryKey: ["clients", caseManagerId] });
    };

    const channel = supabase
      .channel("messages")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `recipient_user_id=eq.${user.id}`,
        },
        invalidateQueries
      )
      .subscribe();

    invalidateQueries();

    return () => {
      channel.unsubscribe();
    };
  }, [caseManagerId]);

  // Function to format message time:
  // If the message was sent today, display the time
  // If it was sent yesterday, display "Yesterday"
  // Otherwise display the date

  const formatMessageTime = (sentAt: string) => {
    //Convert UTC time (that's what is in supabase) to users' local time using Luxon
    const messageDate = DateTime.fromISO(sentAt, { zone: "UTC" }).toLocal();
    const now = DateTime.local();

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
      <Stack.Screen options={{ headerTitle: "Messages" }} />
      <Box className="h-full w-full">
        <Box className="flex flex-grow p-8 flex-col gap-8">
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
                            <Text className="text-lg">
                              {client.first_name} {client.last_name}
                            </Text>
                            <Text className="text-sm opacity-40">
                              {client.latestMessage &&
                                formatMessageTime(client.latestMessage.sent_at)}
                            </Text>
                          </Box>
                          <Box className="flex-row justify-between">
                            <Text
                              className="opacity-40"
                              numberOfLines={1}
                              ellipsizeMode="tail"
                            >
                              {client.latestMessage
                                ? client.latestMessage.content
                                : "No messages"}
                            </Text>
                            {client.unreadCount > 0 && (
                              <Box
                                style={{
                                  width: 20,
                                  height: 20,
                                  borderRadius: 24,
                                  justifyContent: "center",
                                  alignItems: "center",
                                }}
                                className="bg-blue-400"
                              >
                                <Text className="text-neutral-600 text-xs">
                                  {client.unreadCount}
                                </Text>
                              </Box>
                            )}
                          </Box>
                        </Box>
                      </Box>
                    </TouchableOpacity>
                  ))}
            </Box>
          )}
        </Box>
      </Box>
    </ThemedView>
  );
}
