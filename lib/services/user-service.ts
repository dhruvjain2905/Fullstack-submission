import { supabase } from "../supabase";
import { CreateUserDto, User } from "../types/user";

class UserService {
  async createUser(data: CreateUserDto): Promise<User> {
    const { data: user, error } = await supabase
      .from("users")
      .insert([
        {
          ...data,
          created_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to create user: ${error.message}`);
    }

    return user;
  }
  async getUserById(id: string): Promise<User> {
    const { data: user, error } = await supabase
      .from("users")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      throw new Error(`Failed to get user: ${error.message}`);
    }

    if (!user) {
      throw new Error(`User not found with id: ${id}`);
    }

    return user;
  }

  async assignClientToCaseManager({
    client_id,
    case_manager_id,
  }: {
    client_id: string;
    case_manager_id: string;
  }) {
    const { error } = await supabase
      .from("client_case_managers")
      .upsert([{ client_id, case_manager_id }], { onConflict: "client_id" });

    if (error) {
      throw new Error(
        `Failed to assign client to case manager: ${error.message}`
      );
    }
  }

  async removeClientFromCaseManager(data: {
    client_id: string;
    case_manager_id: string;
  }): Promise<void> {
    const { error } = await supabase
      .from("client_case_managers")
      .delete()
      .eq("client_id", data.client_id)
      .eq("case_manager_id", data.case_manager_id);

    if (error) {
      throw new Error(
        `Failed to remove client from case manager: ${error.message}`
      );
    }
  }

  async getClientsForCaseManager(case_manager_id: string): Promise<User[]> {
    const { data, error } = await supabase
      .from("client_case_managers")
      .select("users:client_id(*)")
      .eq("case_manager_id", case_manager_id);

    if (error) {
      throw new Error(`Failed to get clients: ${error.message}`);
    }

    return data.map((record) => record.users as unknown as User);
  }

  async getCaseManagersForClient(client_id: string): Promise<User[]> {
    const { data, error } = await supabase
      .from("client_case_managers")
      .select("users:case_manager_id(*)")
      .eq("client_id", client_id);

    if (error) {
      throw new Error(`Failed to get case managers: ${error.message}`);
    }

    return data.map((record) => record.users as unknown as User);
  }

  async getAllClients(): Promise<User[]> {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("role", "CLIENT");

    if (error) {
      throw new Error(`Failed to get clients: ${error.message}`);
    }

    return data;
  }
}
export default UserService;
