import { Situation } from "../types/situation";
import { supabase } from "../supabase";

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

}

export default SituationService;
