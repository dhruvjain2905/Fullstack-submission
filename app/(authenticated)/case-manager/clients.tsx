import { Avatar } from "@/components/Avatar";
import { ThemedView } from "@/components/ThemedView";
import { Box } from "@/components/ui/box";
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
import LinearGradient from "@/components/ui/linear-gradient";
import { Spinner } from "@/components/ui/spinner";
import { Text } from "@/components/ui/text";
import { Textarea, TextareaInput } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/AuthContext";
import UserService from "@/lib/services/user-service";
import { User } from "@/lib/types/user";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useQuery } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { useState } from "react";
import { ScrollView, TouchableOpacity } from "react-native";

export default function AllClientsPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [drawer, setDrawer] = useState(false);
  const [searchClient, setSearchClient] = useState("");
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
          <LinearGradient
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
          </LinearGradient>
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
          {clients && <Clients clients={filteredClients ?? []} />}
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
          <DrawerBody style={{ paddingVertical: 42, paddingHorizontal: 34 }}>
            <Box className="bg-zinc-950 flex flex-row w-full items-center rounded-lg">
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
            <Clients
              clients={(clients ?? []).filter((client) =>
                (client.first_name + " " + client.last_name)
                  .toLowerCase()
                  .includes(searchClient.toLowerCase())
              )}
            />
          </DrawerBody>
          <DrawerFooter />
        </DrawerContent>
      </Drawer>
    </ThemedView>
  );
}

function Clients({ clients }: { clients: User[] }) {
  return (
    <ScrollView className="w-full">
      <Box className="py-6 w-full gap-6">
        {clients.map((client) => (
          <Box
            key={client.id}
            className="w-full flex flex-row gap-4 items-center"
          >
            <Avatar
              firstName={client.first_name}
              lastName={client.last_name}
              size={48}
            />
            <Box className="flex flex-col justify-between">
              <Text className="text-lg font-semibold">
                {client.first_name} {client.last_name}
              </Text>
            </Box>
          </Box>
        ))}
      </Box>
    </ScrollView>
  );
}
