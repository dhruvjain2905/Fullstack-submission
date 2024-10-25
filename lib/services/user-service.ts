import { CreateUserDto, User } from "../types/user";

class UserService {
  createUser(data: CreateUserDto): Promise<User>;
  getUserById(id: string): Promise<User>;
  updateUserEmail(id: string, email: string): Promise<User>;

  assignClientToCaseManager(data: {
    client_id: string;
    case_manager_id: string;
  }): Promise<void>;
  getClientsForCaseManager(case_manager_id: string): Promise<User[]>;
  getCaseManagersForClient(client_id: string): Promise<User[]>;
}
