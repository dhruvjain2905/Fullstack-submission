import IncidentListTemplate from "@/templates/incidents";
import React from "react";

const mockIncidents = [
  {
    id: "1",
    title: "Issue",
    date: new Date(),
  },

  // Add more mock data as needed
];

export default function ClientIncidentsPage() {
  return <IncidentListTemplate incidents={mockIncidents} userType="client" />;
}
