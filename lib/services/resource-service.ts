import { Resource } from "../types/resource";
import { supabase } from "../supabase";
import { SituationResource } from "../types/situation-resource";

class ResourceService {

    async getResourcesBySituationId(situation_id: string): Promise<SituationResource[]> {
        const { data: resources, error } = await supabase
          .from("situation_resources")
          .select("*")
          .eq("situation_id", situation_id);
    
        if (error) throw error;
        return resources as SituationResource[];
      }

  async getResourceById(id: string): Promise<Resource> {
    const { data: resource_, error } = await supabase
      .from("resources")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;
    return resource_ as Resource;
  }
}

  export default ResourceService;