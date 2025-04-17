import { UserRole } from "@/lib/types/user";
import { User } from "@supabase/supabase-js";
import { useRouter } from "expo-router";
import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

interface AuthContextType {
  user: User & { role: UserRole };
  session: any;
  signIn: (email: string, password: string) => Promise<UserRole>;
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const getInitialSession = async () => {
      const { data, error } = await supabase.auth.getSession();
      if (error) {
        console.error(error);
      } else {
        setSession(data.session);
        if (data.session?.user) {
          const userData = await supabase
            .from("users")
            .select("role")
            .eq("id", data.session.user.id)
            .single();

          setUser({
            ...data.session.user,
            role: userData.data?.role,
          });
        }
      }
      setIsLoading(false);
    };

    getInitialSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        setSession(session);
        if (session?.user) {
          const userData = await supabase
            .from("users")
            .select("role")
            .eq("id", session.user.id)
            .single();

          setUser({
            ...session.user,
            role: userData.data?.role,
          });
        } else {
          setUser(null);
        }
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string): Promise<UserRole> => {
    const { data: authData, error: authError } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });
  
    if (authError) {
      throw authError;
    }
  
    if (!authData?.user) {
      throw new Error("No user data returned");
    }
  
    const { data: userData, error: userError } = await supabase
      .from("users")
      .select("role")
      .eq("id", authData.user.id)
      .single();
  
    if (userError) {
      throw userError;
    }
  
    const userWithRole = {
      ...authData.user,
      role: userData.role,
    };
  
    setUser(userWithRole);
  
    return userData.role; // return the role to ensure role is
                          // passed immediately for home page to render 
  };

  const signUp = async (email: string, password: string) => {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    router.replace("/welcome");
  };

  return (
    <AuthContext.Provider
      value={{ user, session, signIn, signUp, signOut, isLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
}
