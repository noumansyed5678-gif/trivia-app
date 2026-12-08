import { Pressable, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Jumbotron from "./Jumbotron";
import { colors, fonts, ledText } from "../theme";

interface Props {
  score: number;
  total: number;
  onPlayAgain: () => void;
}

function rankFor(score: number, total: number) {
  const r = score / total;
  if (r === 1) return "Hall of Fame";
  if (r >= 0.8) return "MVP";
  if (r >= 0.6) return "All-Star";
  if (r >= 0.4) return "Starter";
  return "Rookie";
}

// Full-time screen: final score, a rank, and Play again.
export default function ResultCard({ score, total, onPlayAgain }: Props) {
  return (
    <View>
      <Jumbotron>
        <View style={styles.panel}>
          <Text style={styles.label}>Full time</Text>
          <Text style={[ledText, styles.title]}>FINAL SCORE</Text>
          <Text style={[ledText, styles.score]} accessibilityLabel={`Final score ${score} out of ${total}`}>
            {score}
            <Text style={styles.total}>/{total}</Text>
          </Text>
          <View style={styles.rank}>
            <Text style={styles.rankText}>{rankFor(score, total)}</Text>
          </View>
        </View>
      </Jumbotron>
      <Pressable onPress={onPlayAgain} accessibilityRole="button" style={({ pressed }) => [styles.btnWrap, pressed && { opacity: 0.85 }]}>
        <LinearGradient colors={["#FFCB5C", "#F09A00"]} style={styles.btn}>
          <Text style={styles.btnText}>Play again</Text>
        </LinearGradient>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { alignItems: "center", paddingVertical: 28, paddingHorizontal: 16 },
  label: { fontFamily: fonts.display, fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: colors.muted },
  title: { fontSize: 30, marginTop: 10, letterSpacing: 3 },
  score: { fontSize: 96, marginTop: 14, lineHeight: 104 },
  total: { fontSize: 40, opacity: 0.7 },
  rank: { marginTop: 14, backgroundColor: colors.led, borderRadius: 4, paddingHorizontal: 16, paddingVertical: 6 },
  rankText: { fontFamily: fonts.display, fontSize: 15, letterSpacing: 3, textTransform: "uppercase", color: "#1B1000" },
  btnWrap: { marginTop: 22, borderRadius: 10, overflow: "hidden" },
  btn: { paddingVertical: 18, alignItems: "center" },
  btnText: { fontFamily: fonts.displayBold, fontSize: 20, letterSpacing: 3, textTransform: "uppercase", color: "#1B1000" },
});
