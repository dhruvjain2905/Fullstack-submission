import { Situation } from "../types/situation";
import { supabase } from "../supabase";
import {CaseSituation} from "../types/case-situation"

class SituationService {

  async getSituationById(id: string): Promise<Situation> {
    const { data: situation_, error } = await supabase
      .from("situations")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;
    return situation_ as Situation;
  }

  async getSituationIdByTitle(title: string): Promise<Situation> {
    const { data: situation_, error } = await supabase
      .from("situations")
      .select("*")
      .eq("title", title)
      .single();

    if (error) throw error;
    return situation_ as Situation;
  }

  async getCaseSituationsByCaseId(case_id: string): Promise<CaseSituation[]> {
    const { data: casesituations, error } = await supabase
      .from("case_situations")
      .select("*")
      .eq("case_id", case_id);

    if (error) throw error;
    return casesituations as CaseSituation[];
  }

}

export default SituationService;
