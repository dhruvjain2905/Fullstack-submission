import { Case, CaseStatus, CreateCaseDto } from "../types/case";

class CaseService {
  createCase(data: CreateCaseDto): Promise<Case>;
  updateCaseStatus(id: string, status: CaseStatus): Promise<Case>;

  getCaseById(id: string): Promise<Case>;
  getCasesByClientId(client_id: string): Promise<Case[]>;
  getCasesByCaseManagerId(case_manager_id: string): Promise<Case[]>;
}
