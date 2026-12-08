import { Pressable, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors, fonts } from "../theme";

interface Props {
  correct: boolean;
  word: string; // e.g. "GOAL!" or "OFFSIDE"
  answer: string;
  isLast: boolean;
  onNext: () => void;
}

// TV-style lower-third that says right or wrong, then moves on.
export default function FeedbackBanner({ correct, word, answer, isLast, onNext }: Props) {
  return (
    <View style={styles.wrap} accessibilityLiveRegion="polite">
      <LinearGradient colors={correct ? ["#6CFF9F", "#22B85F"] : ["#FF6262", "#C21F1F"]} style={styles.word}>
        <Text style={[styles.wordText, !correct && { color: "#fff" }]}>{correct ? "✓ " : "✕ "}{word}</Text>
      </LinearGradient>
      <View style={styles.body}>
        <Text style={styles.headline}>{correct ? "Correct! +1 point" : "Wrong answer — no point"}</Text>
        {!correct && <Text style={styles.detail}>The answer was {answer}</Text>}
      </View>
      <Pressable onPress={onNext} accessibilityRole="button" style={({ pressed }) => pressed && { opacity: 0.85 }}>
        <LinearGradient colors={["#FFCB5C", "#F09A00"]} style={styles.next}>
          <Text style={styles.nextText}>{isLast ? "Final whistle  ›" : "Next question  ›"}</Text>
        </LinearGradient>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: 16, borderRadius: 10, overflow: "hidden", backgroundColor: colors.panel },
  word: { paddingVertical: 10, paddingHorizontal: 18 },
  wordText: { fontFamily: fonts.displayBold, fontSize: 28, letterSpacing: 1.5, color: "#08130C" },
  body: { paddingHorizontal: 18, paddingVertical: 12, gap: 4 },
  headline: { color: colors.text, fontSize: 16, fontWeight: "700" },
  detail: { color: "#C9D1DE", fontSize: 14 },
  next: { paddingVertical: 15, alignItems: "center" },
  nextText: { fontFamily: fonts.display, fontSize: 16, letterSpacing: 2, textTransform: "uppercase", color: "#1B1000" },
});
