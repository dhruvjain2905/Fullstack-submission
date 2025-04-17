import { useAuth } from "@/hooks/AuthContext";
import CaseService from "@/lib/services/case-service";
import SituationService from "@/lib/services/situation-service";
import UserService from "@/lib/services/user-service";
import { CaseStatus } from "@/lib/types/case";
import HomeTemplate from "@/templates/home";
import { format } from "date-fns";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";

export default function Home() {
  const router = useRouter();
  const { user } = useAuth();
  const [userName, setUserName] = useState("");

  const [incidents, setIncidents] = useState<
    Array<{ date: string; tags: string[] }>
  >([]);
  const [isLoading, setIsLoading] = useState(true);

  const userService = new UserService();
  const caseService = new CaseService();
  const situationService = new SituationService();

  useEffect(() => {
    const fetchUserName = async () => {
      try {
        const userData = await userService.getUserById(user?.id || "");
        setUserName(`${userData.first_name} ${userData.last_name}`);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    if (user?.id) {
      fetchUserName();
    }
  }, [user?.id]);

  useEffect(() => {
    const fetchCasesAndSituations = async () => {
      if (!user?.id) return;

      try {
        setIsLoading(true);

        const allCases = await caseService.getCasesByCaseManagerId(user.id);

        const openCases = allCases.filter(
          (caseItem) => caseItem.status === CaseStatus.OPEN
        );

        const formattedIncidents = await Promise.all(
          openCases.map(async (caseItem) => {

            const caseSituations = await situationService.getCaseSituationsByCaseId(
              caseItem.id
            );

            const situationTitles = await Promise.all(
              caseSituations.map(async (cs) => {
                const situation = await situationService.getSituationById(
                  cs.situation_id
                );
                return situation.title
              })
            );

            const formattedDate = format(
              new Date(caseItem.created_at),
              "MMMM d, yyyy"
            );

            return {
              date: formattedDate,
              tags: situationTitles,
            };
          })
        );

        setIncidents(formattedIncidents);
      } catch (error) {
        console.error("Error fetching cases and situations:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCasesAndSituations();
  }, [user?.id]);

  return (
    <HomeTemplate
      userName={userName}
      isCaseManager={true}
      incidents={incidents}
      isLoading={isLoading}
    />
  );
}
