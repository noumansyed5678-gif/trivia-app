import { StyleSheet, Text, View } from "react-native";
import Jumbotron from "./Jumbotron";
import { colors, fonts, ledText } from "../theme";

export type DotState = "hit" | "miss" | "now" | "todo";

interface Props {
  question: number; // 1-based, shown to the player
  total: number;
  score: number;
  dots: DotState[];
  remaining: number; // questions not yet answered
}

// Always-visible stadium scoreboard: question count, score and a result per question.
export default function ScoreBoard({ question, total, score, dots, remaining }: Props) {
  return (
    <Jumbotron>
      <View style={styles.row}>
        <View style={styles.cell}>
          <Text style={styles.label}>Question</Text>
          <Text style={[ledText, styles.small]}>
            {question}
            <Text style={styles.of}>/{total}</Text>
          </Text>
        </View>
        <View style={[styles.cell, styles.scoreCell]}>
          <Text style={styles.label}>Score</Text>
          <Text style={[ledText, styles.big]} accessibilityLabel={`Score ${score}`}>
            {String(score).padStart(2, "0")}
          </Text>
        </View>
        <View style={styles.cell}>
          <Text style={styles.label}>Left</Text>
          <Text style={[ledText, styles.small]}>{String(remaining).padStart(2, "0")}</Text>
        </View>
      </View>
      <View style={styles.dots}>
        {dots.map((d, i) => (
          <View key={i} style={[styles.dot, styles[d]]} />
        ))}
      </View>
    </Jumbotron>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "stretch" },
  cell: { flex: 1, alignItems: "center", justifyContent: "center", paddingVertical: 12, gap: 6 },
  scoreCell: { flex: 1.3, borderLeftWidth: 1, borderRightWidth: 1, borderColor: "rgba(255,255,255,0.07)" },
  label: { fontFamily: fonts.display, fontSize: 10, letterSpacing: 2.4, textTransform: "uppercase", color: colors.muted },
  small: { fontSize: 28 },
  of: { fontSize: 16, opacity: 0.7 },
  big: { fontSize: 46 },
  dots: { flexDirection: "row", justifyContent: "center", gap: 6, paddingBottom: 10 },
  dot: { width: 26, height: 5, borderRadius: 3 },
  hit: { backgroundColor: colors.good },
  miss: { backgroundColor: colors.bad },
  now: { backgroundColor: colors.led },
  todo: { backgroundColor: "rgba(255,255,255,0.14)" },
});
