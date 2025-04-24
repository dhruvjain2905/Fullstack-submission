import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Drawer, DrawerBackdrop, DrawerContent } from "@/components/ui/drawer";
import { Text } from "@/components/ui/text";
import { supabase } from "@/lib/supabase";
import IncidentReportPage from "@/templates/incident-report-page";
import { Link, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { Pressable, ScrollView } from "react-native";
// import { Badge, BadgeText } from "@/components/ui/badge";
// import { BadgeIcon } from "lucide-react-native";

export default function TopicsPage() {
  const [situations, setSituations] = useState<{ id: number; title: string }[]>(
    []
  );
  const [selectedSituations, setSelectedSituations] = useState<
    { id: number; title: string }[]
  >([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { suggestions } = useLocalSearchParams();

  useEffect(() => {
    async function fetchSituations() {
      setLoading(true);
      const { data, error } = await supabase.from("situations").select("*");
      if (error) {
        console.error("Error fetching situations:", error);
      } else {
        setSituations(data);
        if (suggestions) {
          const parsedSuggestions = Array.isArray(suggestions)
            ? JSON.parse(suggestions[0])
            : JSON.parse(suggestions);
          setSelectedSituations(parsedSuggestions);
          console.log("Parsed suggestions:", selectedSituations);
        }
      }
      setLoading(false);
    }
    fetchSituations();
  }, []);

  // Toggle the situation in the selected list
  const handleSituationSelect = (situation: { id: number; title: string }) => {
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

  const [hovered, setHovered] = useState(false);

  return (
    <IncidentReportPage
      overline="Don’t worry, we can help."
      title="Is this what’s happening?"
    >
      <Box className="">
        {selectedSituations.map((situation) => (
          <Box 
            className="p-4 bg-[#252525] color-white rounded-md mb-2" 
            key={situation.id}
          >
            <Text>{situation.title}</Text>
            {/* <BadgeIcon
            /> */}
          </Box>
        ))}
      </Box>
      <Pressable onPress={() => setDrawerOpen(true)}
        onHoverIn={() => setHovered(true)}
        onHoverOut={() => setHovered(false)}
        // base classes + hover‑state class
        className="p-4 bg-[#252525] color-white rounded-md mb-2" 
      >
        <Text>Something's missing</Text>
      </Pressable>

      <Link href={{
    pathname: "/incident/report/create",
    params: { 
      selectedSituations: JSON.stringify(selectedSituations) 
    }
  }} asChild>
        <Button className="absolute bottom-0 self-baseline mt-10" >
          <ButtonText> Continue → </ButtonText>
        </Button>
      </Link>

      <Drawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        anchor="bottom"
        size="lg"
      >
        <DrawerBackdrop />
        <DrawerContent className="bg-[#1d1d1d]">
          <Text className="text-xl font-semibold mb-4">
            Select Situation(s)
          </Text>
          <ScrollView className="display-flex flex-wrap">
            {loading ? (
              <Text>Loading...</Text>
            ) : (
              situations.map((situation) => {
                const selected = selectedSituations.some((item) => item.id === situation.id);
                return  (
                <Pressable
                  key={situation.id}
                  className={` p-3 w-min ${selected? "bg-[#2a3741] border-[#2d6a88] border-[1px]": "bg-[#252525]"} rounded-full mb-2`}
                  onPress={() => handleSituationSelect(situation)}
                >
                  <Text className="w-min">{situation.title}</Text>
                </Pressable>
              )
            })
            )}
          </ScrollView>
          <Button onPress={handleSave} className="mt-4 mb-4">
            <ButtonText>Save</ButtonText>
          </Button>
        </DrawerContent>
      </Drawer>
    </IncidentReportPage>
  );
}
