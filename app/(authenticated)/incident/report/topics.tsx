import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import IncidentReportLayout from "@/templates/incident-report-layout";
import { Link } from "expo-router";

export default function TopicsPage() {
  return (
    <IncidentReportLayout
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

      <Link href="/incident/report/create" asChild>
        <Button>
          <ButtonText> Help me → </ButtonText>
        </Button>
      </Link>
    </IncidentReportLayout>
  );
}
