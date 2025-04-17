import LinearGradient from "@/components/ui/linear-gradient";
import { Text } from "@/components/ui/text";
import { getInitials } from "@/lib/utils";

export function Avatar({
  firstName,
  lastName,
  size = 102,
}: {
  firstName: string;
  lastName: string;
  size?: number;
}) {
  return (
    <LinearGradient
      colors={["#2D6A88", "#C0DCE9"]}
      start={{ x: 0.04, y: 0.5 }}
      end={{ x: 4.28, y: 0.5 }}
      style={{
        width: size,
        height: size,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 4,
        borderColor: "white",
        borderRadius: 50,
        display: "flex",
      }}
    >
      <Text
        style={{
          fontSize: 38,
          lineHeight: 58,
          fontWeight: "500",
          textAlign: "center",
        }}
      >
        {getInitials(firstName, lastName) ?? "--"}
      </Text>
    </LinearGradient>
  );
}
