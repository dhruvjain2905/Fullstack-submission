import { useAuth } from "@/hooks/AuthContext";
import { Redirect } from "expo-router";
import { useState, useEffect } from "react";
import { View } from "react-native";

export default function HomePage() {
  const { user, isLoading } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || isLoading) {
    return <View />;
  }

  return <Redirect href="/welcome" />;
}
