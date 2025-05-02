import { Text } from "@/components/ui/text";
import { getInitials } from "@/lib/utils";
import { View } from "react-native";

function getHashOfString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

function normalizeHash(hash: number, min: number, max: number): number {
  return Math.floor((hash % (max - min)) + min);
}

function generateHSLColor(
  str: string,
  saturationRange: [number, number],
  lightnessRange: [number, number]
): string {
  const hash = getHashOfString(str);
  const h = normalizeHash(hash, 0, 360);
  const s = normalizeHash(hash, saturationRange[0], saturationRange[1]);
  const l = normalizeHash(hash, lightnessRange[0], lightnessRange[1]);
  return `hsl(${h}, ${s}%, ${l}%)`;
}

export function Avatar({
  firstName,
  lastName,
  size = 102,
}: {
  firstName: string;
  lastName: string;
  size?: number;
}) {
  const initials = getInitials(firstName, lastName) ?? "--";
  const fullName = `${firstName} ${lastName}`;

  const backgroundColor = generateHSLColor(fullName, [30, 50], [45, 55]);

  return (
    <View
      style={{
        width: size,
        height: size,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor,
        borderWidth: Math.max(1, Math.round(size * 0.04)),
        borderColor: "white",
        borderRadius: 50,
        display: "flex",
      }}
    >
      <Text
        style={{
          fontSize: size * 0.37,
          lineHeight: size * 0.57,
          fontWeight: "500",
          textAlign: "center",
          color: "white",
        }}
      >
        {initials}
      </Text>
    </View>
  );
}
