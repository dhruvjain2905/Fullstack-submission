import { ThemedView } from "@/components/ThemedView";
import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Text } from "@/components/ui/text";
import { Textarea, TextareaInput } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/AuthContext";
import UserService from "@/lib/services/user-service";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useQuery } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { useState } from "react";
import { ScrollView } from "react-native";

export default function AllClientsPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const caseManagerId = user.id;
  const userService = new UserService();

  const {
    data: clients,
    error,
    isLoading,
  } = useQuery({
    queryKey: ["clients", caseManagerId],
    queryFn: () => userService.getClientsForCaseManager(caseManagerId),
  });

  const filteredClients = clients?.filter((client) =>
    (client.first_name + " " + client.last_name)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const getInitials = (firstName: string, lastName: string): string => {
    const firstInitial = firstName?.charAt(0) || "";
    const lastInitial = lastName?.charAt(0) || "";
    return (firstInitial + lastInitial).toUpperCase() || "??";
  };

  return (
    <ThemedView>
      <Stack.Screen options={{ title: "All Clients" }} />
      <Box className="h-full w-full">
        <Box className="flex flex-row justify-between bg-zinc-800 p-8 pt-12 items-center">
          <Text className="text-xl font-semibold">
            All Clients ({clients ? clients.length : 0})
          </Text>
          <Button variant="solid" action="positive" size="sm">
            <AntDesign name="plus" size={12} color="white" />
            <ButtonText size="sm" className="text-white">
              Add new client
            </ButtonText>
          </Button>
        </Box>
        <Box className="bg-zinc-900 flex flex-grow p-8 items-center">
          <Box className="bg-zinc-950 flex flex-row w-full items-center rounded-lg">
            <AntDesign name="search1" size={16} color="gray" className="p-4" />
            <Textarea className="flex-1 h-full border-0 py-1">
              <TextareaInput
                placeholder="Search by name"
                value={search}
                onChangeText={setSearch}
              ></TextareaInput>
            </Textarea>
          </Box>
          {isLoading && (
            <Box
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Spinner size="small" />
            </Box>
          )}
          {clients && (
            <ScrollView className="w-full">
              <Box className="py-6 w-full gap-6">
                {filteredClients?.map((client) => (
                  <Box key={client.id} className="w-full flex flex-row gap-4">
                    <Box className="w-14 h-14 rounded-full bg-zinc-700 flex items-center justify-center">
                      <Text className="text-lg font-bold">
                        {getInitials(client.first_name, client.last_name)}
                      </Text>
                    </Box>
                    <Box className="flex flex-col justify-between">
                      <Text className="text-lg font-semibold">
                        {client.first_name} {client.last_name}
                      </Text>
                      <Text className="text-sm font-semibold opacity-70">
                        keyword/headline
                      </Text>
                    </Box>
                  </Box>
                ))}
              </Box>
            </ScrollView>
          )}
        </Box>
      </Box>
    </ThemedView>
  );
}
