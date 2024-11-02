import { CreateUserDto, User } from "../types/user";
import { supabase } from '../supabase';

class UserService {
  async createUser(data: CreateUserDto): Promise<User>{
    const { data: user, error } = await supabase
      .from('users')
      .insert([{
        ...data,
        created_at: new Date().toISOString(),
      }])
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to create user: ${error.message}`);
    }

    return user;
  }
  async getUserById(id: string): Promise<User> {
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw new Error(`Failed to get user: ${error.message}`);
    }

    if (!user) {
      throw new Error(`User not found with id: ${id}`);
    }

    return user;
  }

  async assignClientToCaseManager(data: {
    client_id: string;
    case_manager_id: string;
  }): Promise<void>{
    // First verify that the users exist and have correct roles
    const [client, caseManager] = await Promise.all([
      this.getUserById(data.client_id),
      this.getUserById(data.case_manager_id),
    ]);

    if (client.role !== 'client') {
      throw new Error('Specified client_id does not belong to a client user');
    }

    if (caseManager.role !== 'case_manager') {
      throw new Error('Specified case_manager_id does not belong to a case manager');
    }

    const { error } = await supabase
      .from('user_relationships')
      .insert([{
        client_id: data.client_id,
        case_manager_id: data.case_manager_id,
        created_at: new Date().toISOString(),
      }]);

    if (error) {
      throw new Error(`Failed to assign client to case manager: ${error.message}`);
    }
  }



  async getClientsForCaseManager(case_manager_id: string): Promise<User[]>{
    const { data: relationships, error } = await supabase
    .from('user_relationships')
    .select(`
      client_id,
      clients:users!client_id(*)
    `)
    .eq('case_manager_id', case_manager_id);

    if (error) {
      throw new Error(`Failed to get clients: ${error.message}`);
    }

    // Extract the client users from the relationships
    return relationships.map(rel => rel.clients);
  }



  async getCaseManagersForClient(client_id: string): Promise<User[]>{
    const { data: relationships, error } = await supabase
      .from('user_relationships')
      .select(`
        case_manager_id,
        case_managers:users!case_manager_id(*)
      `)
      .eq('client_id', client_id);

    if (error) {
      throw new Error(`Failed to get case managers: ${error.message}`);
    }

    // Extract the case manager users from the relationships
    return relationships.map(rel => rel.case_managers);

  }
}
export default UserService;