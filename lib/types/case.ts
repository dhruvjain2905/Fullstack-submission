import { TimestampFields } from ".";
import { Message } from "./message";
import { Situation } from "./situation";
import { User } from "./user";

export enum CaseStatus {
  OPEN = "OPEN",
  CLOSED = "CLOSED",
  PENDING = "PENDING",
}

export interface Case extends TimestampFields {
  id: string; // uuid
  client_id: string;
  case_manager_id: string;
  situation_id: string;
  status: CaseStatus;
}

export interface CaseWithRelations extends Case {
  client?: User;
  case_manager?: User;
  situation?: Situation;
  messages?: Message[];
}

export interface CreateCaseDto {
  client_id: string;
  case_manager_id: string;
  situation_id: string;
}
