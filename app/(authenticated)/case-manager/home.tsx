import { useAuth } from "@/hooks/AuthContext";
import CaseService from "@/lib/services/case-service";
import SituationService from "@/lib/services/situation-service";
import UserService from "@/lib/services/user-service";
import HomeTemplate from "@/templates/home";
import { useQueries, useQuery } from "@tanstack/react-query";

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

  // 1. Fetch list of cases first
  const {
    data: caseList,
    isLoading: isCasesLoading,
    error: casesError,
  } = useQuery({
    queryKey: ["cases", user?.id],
    queryFn: async () => {
      if (!user?.id) return [];
      return await caseService.getCasesByCaseManagerId(user.id);
    },
    enabled: !!user?.id,
  });

  // 2. Fetch details for each case under unique queryKey
  const caseQueries = useQueries({
    queries:
      caseList?.map((caseItem) => ({
        queryKey: ["case", caseItem.id],
        queryFn: async () => {
          const caseSituations =
            await situationService.getCaseSituationsByCaseId(caseItem.id);
          const tags = await Promise.all(
            caseSituations.map(async (cs) => {
              const situation = await situationService.getSituationById(
                cs.situation_id
              );
              return situation.title;
            })
          );
          return {
            caseDetails: caseItem,
            tags,
          };
        },
        enabled: !!caseItem.id,
      })) || [],
  });

  const incidents = caseQueries.map((q) => q.data).filter((data) => !!data);

  return (
    <HomeTemplate
      userName={userName || ""}
      isCaseManager={true}
      incidents={incidents || []}
      isLoading={isUserLoading || isCasesLoading}
    />
  );
}
