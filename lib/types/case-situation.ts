import { TimestampFields } from ".";


export interface CaseSituation extends TimestampFields {
    id: string;
    case_id: string; // uuid
    situation_id: string;
  }