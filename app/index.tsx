import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Link } from "expo-router";
import { SafeAreaView, View } from "react-native";

export default function HomePage() {
  return (
    <SafeAreaView>
      <View>
        <Box className="h-full w-full items-center justify-center">
          <Link href="/inside" asChild>
            <Button size="md" variant="solid" action="positive">
              <ButtonText>Open app</ButtonText>
            </Button>
          </Link>
        </Box>
      </View>
    </SafeAreaView>
  );
}

