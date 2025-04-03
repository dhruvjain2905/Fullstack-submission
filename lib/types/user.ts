import { TimestampFields } from ".";
import { Case } from "./case";
import { Message } from "./message";

export enum UserRole {
  CLIENT = "CLIENT",
  CASE_MANAGER = "CASE_MANAGER",
}

export interface User extends TimestampFields {
  id: string; // uuid
  role: UserRole;
  email: string;
  first_name: string;
  last_name: string;
  date_of_birth?: string; // ISO date string
  emergency_contact?: string; // Phone number
}

export interface UserWithRelations extends User {
  cases?: Case[];
  messages?: Message[];
  // For case managers
  clients?: User[];
  // For clients
  case_managers?: User[];
}

export interface CreateUserDto {
  first_name: string;
  last_name: string;
  email: string;
  role: UserRole;
}
