import { Pressable, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors, fonts } from "../theme";

// idle: not answered yet · correct / wrong: revealed result · dim: another option after the reveal
export type AnswerStatus = "idle" | "correct" | "wrong" | "dim";

interface Props {
  letter: string;
  text: string;
  status: AnswerStatus;
  disabled: boolean;
  onPress: () => void;
}

const FACE: Record<AnswerStatus, readonly [string, string]> = {
  idle: ["#F7F8FB", "#D8DDE6"],
  dim: ["#F7F8FB", "#D8DDE6"],
  correct: ["#5CF59B", "#1FAE58"],
  wrong: ["#FF8080", "#D43232"],
};

const KEY: Record<AnswerStatus, readonly [string, string]> = {
  idle: ["#273246", "#121926"],
  dim: ["#273246", "#121926"],
  correct: [colors.goodDark, "#0A5229"],
  wrong: [colors.badDark, "#4F0A0A"],
};

export default function AnswerButton({ letter, text, status, disabled, onPress }: Props) {
  const mark = status === "correct" ? "✓" : status === "wrong" ? "✕" : null;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={`${letter}: ${text}${status === "correct" ? ", correct answer" : status === "wrong" ? ", wrong" : ""}`}
      style={({ pressed }) => [styles.wrap, status === "dim" && styles.dim, pressed && styles.pressed]}
    >
      <LinearGradient colors={FACE[status]} style={styles.face}>
        <LinearGradient colors={KEY[status]} style={styles.key}>
          <Text style={styles.keyText}>{letter}</Text>
        </LinearGradient>
        <Text style={[styles.text, status === "wrong" && styles.textLight]} numberOfLines={3}>
          {text}
        </Text>
        {mark && (
          <View style={[styles.mark, status === "wrong" && styles.markWrong]}>
            <Text style={styles.markText}>{mark}</Text>
          </View>
        )}
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderRadius: 8,
    shadowColor: "#000",
    shadowOpacity: 0.45,
    shadowRadius: 0,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },
  pressed: { transform: [{ translateY: 2 }] },
  dim: { opacity: 0.4 },
  face: { flexDirection: "row", alignItems: "center", minHeight: 62, borderRadius: 8, overflow: "hidden" },
  key: { alignSelf: "stretch", width: 50, alignItems: "center", justifyContent: "center" },
  keyText: { fontFamily: fonts.displayBold, fontSize: 22, color: "#fff" },
  text: { flex: 1, paddingHorizontal: 14, paddingVertical: 10, fontSize: 17, fontWeight: "700", color: "#0B0F16" },
  textLight: { color: "#fff" },
  mark: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.goodDark,
  },
  markWrong: { backgroundColor: colors.badDark },
  markText: { color: "#fff", fontSize: 16, fontWeight: "900" },
});
