import { Avatar } from "@/components/Avatar";
import { ThemedView } from "@/components/ThemedView";
import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import {
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
} from "@/components/ui/drawer";
import { Heading } from "@/components/ui/heading";
import { Spinner } from "@/components/ui/spinner";
import { Text } from "@/components/ui/text";
import { Textarea, TextareaInput } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/AuthContext";
import UserService from "@/lib/services/user-service";
import { User } from "@/lib/types/user";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { useState } from "react";
import { Alert, ScrollView, TouchableOpacity } from "react-native";

export default function AllClientsPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [drawer, setDrawer] = useState(false);
  const [searchClient, setSearchClient] = useState("");
  const caseManagerId = user.id;
  const userService = new UserService();
  const queryClient = useQueryClient();

  const {
    data: clients,
    error,
    isLoading,
  } = useQuery({
    queryKey: ["clients", caseManagerId],
    queryFn: () => userService.getClientsForCaseManager(caseManagerId),
  });

  const { data: allClients, isLoading: allClientsLoading } = useQuery({
    queryKey: ["allClients"],
    queryFn: () => userService.getAllClients(),
  });

  const handleAddClient = async (client: User) => {
    Alert.alert(
      "Add Client",
      `Are you sure you want to add ${client.first_name} ${client.last_name} to your clients?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Add",
          onPress: async () => {
            try {
              await userService.assignClientToCaseManager({
                client_id: client.id,
                case_manager_id: caseManagerId,
              });

              queryClient.invalidateQueries({
                queryKey: ["clients", caseManagerId],
              });
              queryClient.invalidateQueries({ queryKey: ["allClients"] });
            } catch (error) {
              console.error("Error adding client:", error);
            }
          },
        },
      ]
    );
  };

  const handleRemoveClient = async (client: User) => {
    Alert.alert(
      "Remove Client",
      `Are you sure you want to remove ${client.first_name} ${client.last_name} from your clients?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Remove",
          style: "destructive",
          onPress: async () => {
            try {
              await userService.removeClientFromCaseManager({
                client_id: client.id,
                case_manager_id: caseManagerId,
              });

              queryClient.invalidateQueries({
                queryKey: ["clients", caseManagerId],
              });
              queryClient.invalidateQueries({ queryKey: ["allClients"] });
            } catch (error) {
              console.error("Error removing client:", error);
            }
          },
        },
      ]
    );
  };

  return (
    <ThemedView>
      <Stack.Screen options={{ title: "All Clients" }} />
      <Box style={{ height: "100%", width: "100%" }}>
        <Box
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            padding: 28,
          }}
        >
          <Text style={{ fontSize: 18 }}>
            All Clients ({clients ? clients.length : 0})
          </Text>
          {/* <LinearGradient
            colors={["#2D6A88", "#C0DCE9"]}
            start={{ x: 0.04, y: 0.5 }}
            end={{ x: 4.28, y: 0.5 }}
            style={{ borderRadius: 4 }}
          >
            <TouchableOpacity
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                paddingHorizontal: 8,
                paddingVertical: 6,
                gap: 1,
              }}
              onPress={() => {
                setDrawer(true);
              }}
            >
              <AntDesign name="plus" size={18} color="white" />
              <Text style={{ fontSize: 12 }}>New client</Text>
            </TouchableOpacity>
          </LinearGradient> */}
        </Box>

        <Box
          className="bg-zinc-900"
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box style={{ flex: 1, display: "flex", flexDirection: "column" }}>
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

            {!isLoading && clients && (
              <ScrollView
                style={{ width: "100%" }}
                contentContainerStyle={{ padding: 16 }}
              >
                <Clients
                  clients={clients ?? []}
                  handleRemoveClient={handleRemoveClient}
                />
              </ScrollView>
            )}
          </Box>

          <Box
            style={{
              width: "100%",
              paddingHorizontal: 16,
              paddingVertical: 20,
              paddingBottom: 32,
            }}
          >
            <Button style={{ width: "100%" }} onPress={() => setDrawer(true)}>
              <ButtonText>Add Client</ButtonText>
            </Button>
          </Box>
        </Box>
      </Box>

      <Drawer
        anchor="bottom"
        isOpen={drawer}
        onClose={() => {
          setDrawer(false);
        }}
        size="lg"
      >
        <DrawerBackdrop />
        <DrawerContent style={{ backgroundColor: "#1D1D1D", padding: 0 }}>
          <DrawerHeader
            style={{
              paddingHorizontal: 28,
              paddingVertical: 20,
              backgroundColor: "#252525",
            }}
          >
            <Heading size="lg">Add New Client</Heading>
            <DrawerCloseButton>
              <AntDesign name="close" size={16} color="white" />
            </DrawerCloseButton>
          </DrawerHeader>
          <DrawerBody style={{ padding: 28, flex: 1, display: "flex" }}>
            <Box className="bg-zinc-950 flex flex-row w-full items-center rounded-lg mb-7">
              <AntDesign
                name="search1"
                size={16}
                color="gray"
                className="p-3"
              />
              <Textarea className="flex-1 h-full border-0 py-1">
                <TextareaInput
                  placeholder="Search client"
                  value={searchClient}
                  onChangeText={setSearchClient}
                ></TextareaInput>
              </Textarea>
            </Box>
            {allClientsLoading ? (
              <Box
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                  height: "100%",
                  minHeight: 200,
                }}
              >
                <Spinner size="small" />
              </Box>
            ) : (
              <Clients
                clients={(allClients ?? [])
                  .filter(
                    (client) =>
                      !clients?.some(
                        (existingClient) => existingClient.id === client.id
                      )
                  )
                  .filter((client) =>
                    (client.first_name + " " + client.last_name)
                      .toLowerCase()
                      .includes(searchClient.toLowerCase())
                  )}
                adding={true}
                handleAddClient={handleAddClient}
              />
            )}
          </DrawerBody>
          <DrawerFooter />
        </DrawerContent>
      </Drawer>
    </ThemedView>
  );
}

function Clients({
  clients,
  handleAddClient,
  handleRemoveClient,
  adding = false,
}: {
  clients: User[];
  handleAddClient?: (client: User) => void;
  handleRemoveClient?: (client: User) => void;
  adding?: boolean;
}) {
  return (
    <Box className="w-full gap-1">
      {clients.length === 0 && (
        <Text className="text-center text-gray-400">No clients.</Text>
      )}
      {clients.map((client) => (
        <Box
          key={client.id}
          className="w-full flex flex-row gap-4 items-center mb-6"
        >
          <Avatar
            firstName={client.first_name}
            lastName={client.last_name}
            size={48}
          />
          <Box
            style={{
              flex: 1,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Text className="text-lg font-semibold">
              {client.first_name} {client.last_name}
            </Text>
            {adding ? (
              <TouchableOpacity
                className="w-10 flex items-center justify-center"
                onPress={() => handleAddClient?.(client)}
              >
                <AntDesign name="plus" size={16} color="white" />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                className="w-10 flex items-center justify-center"
                onPress={() => handleRemoveClient?.(client)}
              >
                <AntDesign name="deleteuser" size={16} color="white" />
              </TouchableOpacity>
            )}
          </Box>
        </Box>
      ))}
    </Box>
  );
}
