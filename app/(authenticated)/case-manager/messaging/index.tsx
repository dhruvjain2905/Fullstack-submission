import { ThemedView } from "@/components/ThemedView";
import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Text } from "@/components/ui/text";
import { Textarea, TextareaInput } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/AuthContext";
import UserService from "@/lib/services/user-service";
import CaseService from "@/lib/services/case-service";
import MessageService from "@/lib/services/message-service";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useQuery } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { useState } from "react";
import { ScrollView } from "react-native";
import { DateTime } from "luxon";

export default function AllClientsPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const caseManagerId = user.id;
  const userService = new UserService();
  const caseService = new CaseService();
  const messageService = new MessageService();

  // Get cases managed by current case manager
  const {
    data: cases,
    isLoading: isLoadingCases,
    error: errorCases,
  } = useQuery({
    queryKey: ["cases", caseManagerId],
    queryFn: () => caseService.getCasesByCaseManagerId(caseManagerId),
  });

  // Only get cases with status "OPEN"
  const activeCases = cases?.filter((c) => c.status === "OPEN") || [];

  // Get the latest message for each active case
  const {
    data: messages,
    isLoading: isLoadingMessages,
  } = useQuery({
    queryKey: ["latestMessages", activeCases.map((c) => c.id)],
    queryFn: async () => {
    const messagesMap: { [key: string]: Message } = {}; 
      for (const c of activeCases) {
        const msgs = await messageService.getMessagesByCase(c.id);
        if (msgs && msgs.length > 0) {
          messagesMap[c.id] = msgs[msgs.length - 1];
        }
      }
      return messagesMap;
    },
    enabled: activeCases.length > 0,
  });

  // Get clients for the case manager
  const {
    data: clients,
    isLoading: isLoadingClients,
    error: errorClients,
  } = useQuery({
    queryKey: ["clients", caseManagerId],
    queryFn: () => userService.getClientsForCaseManager(caseManagerId),
  });

  // function to get initials from first and last name
  const getInitials = (firstName, lastName) => {
    const firstInitial = firstName?.charAt(0) || "";
    const lastInitial = lastName?.charAt(0) || "";
    return (firstInitial + lastInitial).toUpperCase() || "??";
  };

  // Function to format message time:
  // If the message was sent today, display the time
  // If it was sent yesterday, display "Yesterday"
  // Otherwise display the date

  const formatMessageTime = (sentAt) => {
    //Convert UTC time (that's what is in supabase) to Los Angeles time using Luxon
    const messageDate = DateTime.fromISO(sentAt, { zone: "utc" }).setZone("America/Los_Angeles");
    const now = DateTime.now().setZone("America/Los_Angeles");
  
    if (messageDate.hasSame(now, 'day')) {
      return messageDate.toFormat('h:mm a'); // Show time if today
    } else if (messageDate.hasSame(now.minus({ days: 1 }), 'day')) {
      return "Yesterday";
    } else {
      return messageDate.toFormat('MM/dd/yyyy'); // Show formatted date for earlier messages
    }
  };
  
  

  //filter active cases by checking the client's name 
  const filteredCases = activeCases.filter((c) => {
    const client = clients?.find((client) => client.id === c.client_id);
    const fullName = client ? `${client.first_name} ${client.last_name}`.toLowerCase() : "";
    return fullName.includes(search.toLowerCase());
  });

  return (
    <ThemedView>
      <Stack.Screen options={{ title: "Messages" }} />
      <Box className="h-full w-full">
        <Box className="flex flex-row justify-between bg-zinc-800 p-8 pt-12 items-center">
          <Text className="text-xl font-semibold">Messages</Text>
        </Box>
        <Box className="bg-zinc-900 flex flex-grow p-8">
          {/* Search bar */}
          <Box className="bg-zinc-950 flex flex-row w-full items-center rounded-lg mb-4">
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
          {(isLoadingCases || isLoadingMessages || isLoadingClients) ? (
            <Box style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
              <Spinner size="small" />
            </Box>
          ) : (
            <ScrollView className="w-full">
              <Box className="py-6 w-full gap-6">
                {filteredCases.map((c) => {
                  // Look up the corresponding client for this case
                  const client = clients?.find((client) => client.id === c.client_id);
                  const clientName = client
                    ? `${client.first_name} ${client.last_name}`
                    : "Loading...";
                  const clientInitials = client ? getInitials(client.first_name, client.last_name) : "??";
                  const latestMessage = messages?.[c.id];

                  return (
                    <Box key={c.id} className="w-full flex flex-row gap-4">
                      <Box className="w-14 h-14 rounded-full bg-zinc-700 flex items-center justify-center">
                        <Text className="text-lg font-bold">{clientInitials}</Text>
                      </Box>
                      <Box className="flex flex-col justify-between">
                        <Text className="text-lg font-semibold">{clientName}</Text>
                        <Text className="text-sm font-semibold opacity-70">
                          {latestMessage?.content || "No messages yet"}
                        </Text>
                        <Text className="text-xs">
                          {latestMessage?.sent_at
                            ? formatMessageTime(latestMessage.sent_at)
                            : ""}
                        </Text>
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            </ScrollView>
          )}
        </Box>
      </Box>
    </ThemedView>
  );
}
