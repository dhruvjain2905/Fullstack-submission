import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { SafeAreaView, View } from "react-native";
import { Link, useRouter } from "expo-router";
import { useAuth } from "@/hooks/AuthContext";

export default function HomePage() {
  const { user } = useAuth();
  const router = useRouter();

  const handleNavigation = () => {
    if (user) {
      router.push("/inside");
    } else {
      router.push("/");
    }
  };

  return (
    <SafeAreaView>
      <View>
        <Box className="h-full w-48 mx-auto items-stretch justify-center gap-8">
          <Link href="/sign-in" asChild>
            <Button size="md" variant="solid" action="positive">
              <ButtonText>Sign In</ButtonText>
            </Button>
          </Link>
          <Link href="/sign-up" asChild>
            <Button size="md" variant="solid" action="positive">
              <ButtonText>Sign Up</ButtonText>
            </Button>
          </Link>

          <Link href="/client/incident" asChild>
            <Button size="md" variant="solid" action="positive">
              <ButtonText>Report Incidents</ButtonText>
            </Button>
          </Link>
        </Box>
      </View>
    </SafeAreaView>
  );
}
