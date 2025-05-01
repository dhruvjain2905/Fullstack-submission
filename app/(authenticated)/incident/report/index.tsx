import { Button, ButtonText } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Textarea, TextareaInput } from "@/components/ui/textarea";
import IncidentReportPage from "@/templates/incident-report-page";
import { router } from "expo-router";
import { useState } from "react";
import { ThemedView } from "@/components/ThemedView";
import { ScrollView } from "react-native";

export default function IncidentPage() {
  const [incident, setIncident] = useState("");
  const [loading, setLoading] = useState(false);

  const handleIncidents = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        process.env.EXPO_PUBLIC_SUPABASE_URL + "/functions/v1/query_situations",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({
            query: incident,
          }),
        }
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      const situations = data.map(
        (situation: { id: number; title: string }) => ({
          id: situation.id,
          title: situation.title,
        })
      );

      router.push(
        `/incident/report/topics?suggestions=${encodeURIComponent(
          JSON.stringify(situations)
        )}`
      );
    } catch (error) {
      console.error("Error fetching situations:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemedView className="flex-1">
      <ScrollView className="flex-1" contentContainerStyle={{ flexGrow: 1 }}>
        <IncidentReportPage
          overline="First, take a deep breath."
          title="Tell us what’s going on."
        >
          <Textarea className="wb-4 mb-4 flex-1" size="lg">
            <TextareaInput
              className="flex-1"
              placeholder={`Someone is forcing me to do things I don’t want to do, and I don’t know how to get away.`}
              value={incident}
              onChangeText={setIncident}
            />
          </Textarea>
          <Button size="lg" onPress={handleIncidents}>
            {loading ? (
              <Spinner color="white" size="small" />
            ) : (
              <ButtonText>Help me →</ButtonText>
            )}
          </Button>
        </IncidentReportPage>
      </ScrollView>
    </ThemedView>
  );
}
