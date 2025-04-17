import { useLocalSearchParams } from "expo-router";
import InterfaceTemplate from "@/templates/incident-view";
import { useEffect } from "react";
import { Resource } from "@/lib/types/resource";

export default function IncidentView() {
  const params = useLocalSearchParams();
  const { date, tags, resources } = params;

  useEffect(() => {
    console.log('Received params:', params);
    console.log('Date:', date);
    console.log('Tags:', tags);
    console.log('Resources:', resources);
  }, [params]);

  // Add error handling for parsing tags
  let parsedTags: string[] = [];
  try {
    parsedTags = tags ? JSON.parse(tags as string) : [];
  } catch (error) {
    console.error('Error parsing tags:', error);
  }

  // Add error handling for parsing resources
  let parsedResources: Resource[] = [];
  try {
    parsedResources = resources ? JSON.parse(resources as string) : [];
  } catch (error) {
    console.error('Error parsing resources:', error);
  }

  return (
    <InterfaceTemplate
      date={date as string}
      tags={parsedTags}
      resources={parsedResources}
    />
  );
}
