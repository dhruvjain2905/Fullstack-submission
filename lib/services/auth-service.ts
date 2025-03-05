import { supabase } from '../supabase';

export class AuthService {
    //do we want to specify a redirect URL or is default homepage fine
    async signUpWithEmail(email: string, password: string) {
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password,
        });
    }

    async signUp(email: string, password: string, firstName: string, lastName: string) {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: { firstName, lastName }, // will be metadata
            },
        });
        
        if (error) throw error;
        return data;
    }

    //If you want users to confirm their phone number on signup, 
    //you need to set up an SMS provider. Each provider has its own configuration. 
    //Supported providers include MessageBird, Twilio, Vonage, and TextLocal (community-supported).
    async signUpWithPhone(phone: string, password: string) {
        const { data, error } = await supabase.auth.signUp({
            phone: phone,
            password: password,
        });
        
        if (error) throw error;
        return data;
    }

    async signInWithEmail(email: string, password: string) {
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password,
        });
        
        if (error) throw error;
        return data;
    }

    async signInWithPhone(phone: string, password: string) {
        const { data, error } = await supabase.auth.signInWithPassword({
            phone: phone,
            password: password,
        });
        
        if (error) throw error;
        return data;
    }

    async signOut() {
        const { error } = await supabase.auth.signOut();
        
        if (error) throw error;
        return { message: 'signed out successfully' };
    }

    // we should probably implement this in future
    /*
    async resetPasswordForEmail(email: string) {
        const { data, error } = await supabase.auth.resetPasswordForEmail({
            email, { redirectTo: changePasswordPage, //don't have real url yet
        });
        if (error) throw error;
        return data
    }

    async updatePassword(password: string) {
        const { data, error } = await supabase.auth.updateUser({ password: new_password });
        if (error) throw error;  
        return data
    }
    */

    async isCaseManagerWhitelisted(email: string): Promise<{ isWhitelisted: boolean; error?: string }> {
        const { data, error } = await supabase
            .from('case_manager_whitelist')
            .select('email')
            .eq('email', email)
            .single();
        
        console.log('Whitelist check response:', { data, error });
        
        if (error) {
            if (error.code === 'PGRST116') {
                console.log('No whitelist entry found for email:', email);
                return { isWhitelisted: false, error: "Email not found in case manager whitelist" };
            }
            console.log('Whitelist check error:', error);
            return { isWhitelisted: false, error: `Failed to check case manager whitelist: ${error.message}` };
        }
        
        return { isWhitelisted: !!data };
    }
}