import { Case, CaseStatus, CreateCaseDto } from "../types/case";
import { supabase } from "../supabase";

class CaseService {
  async createCase(data: CreateCaseDto): Promise<Case> {
    const { data: newCase, error } = await supabase
      .from("cases")
      .insert([data])
      .select("*")
      .single();

    if (error) throw error;
    return newCase as Case;
  }

  async updateCaseStatus(id: string, status: CaseStatus): Promise<Case> {
    const { data: updatedCase, error } = await supabase
      .from("cases")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select("*")
      .single();

    if (error) throw error;
    return updatedCase as Case;
  }

  async getCaseById(id: string): Promise<Case> {
    const { data: case_, error } = await supabase
      .from("cases")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;
    return case_ as Case;
  }

  async getCasesByClientId(client_id: string): Promise<Case[]> {
    const { data: cases, error } = await supabase
      .from("cases")
      .select("*")
      .eq("client_id", client_id)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return cases as Case[];
  }

  async getCasesByCaseManagerId(case_manager_id: string): Promise<Case[]> {
    const { data: cases, error } = await supabase
      .from("cases")
      .select("*")
      .eq("case_manager_id", case_manager_id)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return cases as Case[];
  }
}

export default CaseService;
