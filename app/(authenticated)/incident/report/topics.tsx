import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import IncidentReportPage from "@/templates/incident-report-page";
import { Link } from "expo-router";
import React, { useEffect, useState } from "react";
import { Stack, useRouter } from "expo-router";
import { Input, InputField } from "@/components/ui/input";
import { useAuth } from "@/hooks/AuthContext";
import UserService from "@/lib/services/user-service";
import { supabase } from "@/lib/supabase";
import { User } from "@/lib/types/user";
import {
  Drawer,
  DrawerBackdrop,
  DrawerContent,
} from "@/components/ui/drawer"
import { Badge } from "@/components/ui/badge";
import { Pressable, ScrollView } from "react-native";

export default function TopicsPage() {
  const router = useRouter();
  const [situations, setSituations] = useState<{ id: number; title: string; }[]>([]);
  const [selectedSituations, setSelectedSituations] = useState<{ id: number; title: string; }[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
      async function fetchSituations() {
        setLoading(true);
        const { data, error } = await supabase.from("situations").select("*");
        if (error) {
          console.error("Error fetching situations:", error);
        } else {
          setSituations(data);
        }
        setLoading(false);
      }
      fetchSituations();
    }, []);
  
    // Toggle the situation in the selected list
    const handleSituationSelect = (situation: { id: number; title: string; }) => {
      if (selectedSituations.some((item) => item.id === situation.id)) {
        setSelectedSituations(
          selectedSituations.filter((item) => item.id !== situation.id)
        );
      } else {
        setSelectedSituations([...selectedSituations, situation]);
      }
    };
  
    const handleSave = () => {
      setDrawerOpen(false);
  
    };
  
    return (
      <IncidentReportPage
        overline="Don’t worry, we can help."
        title="Is this what’s happening?"
      >
  
        <Box className="mb-4">
          <Text className="border p-4 rounded mb-2">In another state</Text>
          <Text className="border p-4 rounded mb-2">Have no one to talk to</Text>
          <Text className="border p-4 rounded">
            Have no where to stay the night
          </Text>
        </Box>
        <Box className="flex-row flex-wrap mb-4">
          {selectedSituations.map((situation) => (
            <Badge key={situation.id} className="mr-2 mb-2">
              <Text>{situation.title}</Text>
            </Badge>
          ))}
        </Box>

        <Link href="/incident/report/create" asChild>
          <Button>
            <ButtonText> Continue → </ButtonText>
          </Button>
        </Link>
  
        <Button onPress={() => setDrawerOpen(true)} className="mt-4">
          <ButtonText>Something's missing</ButtonText>
        </Button>

        <Drawer
          isOpen={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          anchor="bottom"
          size="lg"
        >
          <DrawerBackdrop/>
          <DrawerContent>
            <Text className="text-xl font-semibold mb-4">
              Select Situation(s)
            </Text>
            <ScrollView>
            {loading ? (
              <Text>Loading...</Text>
            ) : (
              situations.map((situation) => (
                <Pressable
                  key={situation.id}
                  className="border p-4 rounded mb-2"
                  onPress={() => handleSituationSelect(situation)}
                >
                  <Text>{situation.title}</Text>
                </Pressable>
              ))
            )}
            </ScrollView>
            <Button onPress={handleSave} className="mt-4">
              <ButtonText>Save</ButtonText>
            </Button>
          </DrawerContent>
        </Drawer>
      </IncidentReportPage>
    );
  // return (
  //   <IncidentReportPage
  //     overline="Don’t worry, we can help."
  //     title="Is this what’s happening?"
  //   >
  //     <Box className="mb-4">
  //       <Text className="border p-4 rounded mb-2">In another state</Text>
  //       <Text className="border p-4 rounded mb-2">Have no one to talk to</Text>
  //       <Text className="border p-4 rounded">
  //         Have no where to stay the night
  //       </Text>
  //     </Box>

  //     <Link href="/incident/report/create" asChild>
  //       <Button>
  //         <ButtonText> Continue → </ButtonText>
  //       </Button>
  //     </Link>
  //   </IncidentReportPage>
  // );
}
