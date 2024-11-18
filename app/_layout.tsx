import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import "@/global.css";
import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/useColorScheme";
import { Stack, useRouter } from "expo-router";
import { AuthProvider, useAuth } from "../hooks/AuthContext";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <AuthProvider>
      <GluestackUIProvider mode="light">
        <ThemeProvider
          value={colorScheme === "dark" ? DarkTheme : DefaultTheme}
        >
          {/* <Stack>
            <Stack.Screen
              name="index"
              options={{ headerShown: false, title: "" }}
            />
            <Stack.Screen name="inside" options={{ title: "Angelito App" }} />
            <Stack.Screen name="+not-found" />
          </Stack> */}
          <RootNavigator />
        </ThemeProvider>
      </GluestackUIProvider>
    </AuthProvider>
  );
}

function RootNavigator() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  if (isLoading) {
    return null;
  }

  if (user) {
    router.replace("/inside");
    return null;
  }

  return (
    <Stack>
      {!user ? (
        <Stack.Screen
          name="sign-in"
          options={{ headerShown: false, title: "Sign In" }}
        />
      ) : (
        <>
          <Stack.Screen
            name="index"
            options={{ headerShown: false, title: "" }}
          />
          <Stack.Screen name="sign-in" options={{ title: "Angelito App" }} />
        </>
      )}
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}
