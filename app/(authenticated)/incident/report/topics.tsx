import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Drawer, DrawerBackdrop, DrawerContent } from "@/components/ui/drawer";
import { Text } from "@/components/ui/text";
import { supabase } from "@/lib/supabase";
import IncidentReportPage from "@/templates/incident-report-page";
import { Link, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { Pressable, ScrollView, View } from "react-native";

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

  return (
    <IncidentReportPage
      overline="Don’t worry, we can help."
      title="Is this what’s happening?"
    >
      <ScrollView style={{
          width: '80%',
          marginBottom: 100,
          alignSelf: 'center',      // centers the ScrollView itself
        }}
        contentContainerStyle={{
          justifyContent: 'center', // vertical centering
          alignItems: 'center',     // horizontal centering of children
        }}
      >
        <Box className="justify-center items-center mb-4">
          {selectedSituations.map((situation) => (
            <Pressable
              key={situation.id}
              className="flex flex-row justify-between p-4 bg-[#252525] color-white rounded-md mb-2 w-full"
              onPress={() => handleSituationSelect(situation)}
            >
              <Text className="pr-4">{situation.title}</Text>
              <Text className="align-middle">–</Text>
            </Pressable>
          ))}
        </Box>
        <Pressable
          onPress={() => setDrawerOpen(true)}
          // base classes + hover‑state class
          className="flex flex-row justify-between p-4 bg-neutral-700 color-white rounded-md mb-2 w-full"
        >
          <Text>Something's missing</Text>
          <Text>+</Text>
        </Pressable>
      </ScrollView>
      <Link
        href={{
          pathname: "/incident/report/create",
          params: {
            selectedSituations: JSON.stringify(selectedSituations),
          },
        }}
        asChild
      >
        <Button className="absolute bottom-0 self-baseline mt-10">
          <ButtonText>Continue</ButtonText>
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
          <ScrollView style={{
              width: '95%',
              alignSelf: 'center',      // centers the ScrollView itself
            }}
            className="display-flex flex-wrap">
            {loading ? (
              <Text>Loading...</Text>
            ) : (
              situations.map((situation) => {
                const selected = selectedSituations.some(
                  (item) => item.id === situation.id
                );
                return (
                  <Pressable
                    key={situation.id}
                    className={` p-3 w-min ${selected ? "bg-[#2a3741] border-[#2d6a88] border-[1px]" : "bg-[#252525]"} rounded-full mb-2`}
                    onPress={() => handleSituationSelect(situation)}
                  >
                    <Text className="w-min">{situation.title}</Text>
                  </Pressable>
                );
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
