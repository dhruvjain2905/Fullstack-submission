import { useAuth } from "@/hooks/AuthContext";
import CaseService from "@/lib/services/case-service";
import SituationService from "@/lib/services/situation-service";
import UserService from "@/lib/services/user-service";
import HomeTemplate from "@/templates/home";
import { useQuery } from "@tanstack/react-query";

export default function Home() {
  const { user } = useAuth();
  const userService = new UserService();
  const caseService = new CaseService();
  const situationService = new SituationService();

  // 1. Fetch user name
  const {
    data: userName,
    isLoading: isUserLoading,
    error: userError,
  } = useQuery({
    queryKey: ["user", user?.id],
    queryFn: async () => {
      if (!user?.id) return "";
      const userData = await userService.getUserById(user.id);
      return `${userData.first_name} ${userData.last_name}`;
    },
    enabled: !!user?.id,
  });

  // 2. Fetch open cases with situation tags
  const {
    data: incidents,
    isLoading: isCasesLoading,
    error: casesError,
  } = useQuery({
    queryKey: ["cases", user?.id],
    queryFn: async () => {
      if (!user?.id) return [];

      const cases = await caseService.getCasesByClientId(user.id);

      const formattedIncidents = await Promise.all(
        cases.map(async (caseItem) => {
          const caseSituations =
            await situationService.getCaseSituationsByCaseId(caseItem.id);

          const titles = await Promise.all(
            caseSituations.map(async (cs) => {
              const situation = await situationService.getSituationById(
                cs.situation_id
              );
              return situation.title;
            })
          );

          console.log({
            caseDetails: caseItem,
            tags: titles,
          });

          return {
            caseDetails: caseItem,
            tags: titles,
          };
        })
      );

      return formattedIncidents;
    },
    enabled: !!user?.id,
  });

  return (
    <HomeTemplate
      userName={userName || ""}
      isCaseManager={false}
      incidents={incidents || []}
      isLoading={isUserLoading || isCasesLoading}
    />
  );
}
