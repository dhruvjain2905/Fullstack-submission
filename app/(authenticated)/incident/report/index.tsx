import { Button, ButtonText } from "@/components/ui/button";
import { Textarea, TextareaInput } from "@/components/ui/textarea";
import IncidentReportLayout from "@/templates/incident-report-layout";
import { Link } from "expo-router";

export default function IncidentPage() {
  return (
    <IncidentReportLayout
      overline="First, take a deep breath."
      title="Tell us what’s going on."
    >
      <Textarea className="wb-4 mb-4 flex-1" size="lg">
        <TextareaInput
          className="h-64"
          placeholder={`"Someone is forcing me to do things I don’t want to do, and I don’t know how to get away."`}
        />
      </Textarea>
      <Link href="/incident/report/topics" asChild>
        <Button size="lg">
          <ButtonText>Help me →</ButtonText>
        </Button>
      </Link>
    </IncidentReportLayout>
  );
}
