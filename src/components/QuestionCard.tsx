import { StyleSheet, Text, View } from "react-native";
import AnswerButton, { AnswerStatus } from "./AnswerButton";
import { LEAGUES, RoundQuestion } from "../data/questions";
import { colors, fonts } from "../theme";

interface Props {
  question: RoundQuestion;
  picked: number | null; // index the player tapped, or null if not answered yet
  onPick: (index: number) => void;
}

const LETTERS = ["A", "B", "C", "D"];

function statusFor(i: number, answer: number, picked: number | null): AnswerStatus {
  if (picked === null) return "idle";
  if (i === answer) return "correct";
  if (i === picked) return "wrong";
  return "dim";
}

// A broadcast-style card with the sport, the question and its four answer buttons.
export default function QuestionCard({ question, picked, onPick }: Props) {
  const league = LEAGUES[question.league];
  return (
    <View style={styles.card}>
      <View style={[styles.stripe, { backgroundColor: league.color }]} />
      <Text style={[styles.chip, { color: league.color }]}>
        {league.icon}  {league.name}
      </Text>
      <Text style={styles.prompt}>{question.prompt}</Text>
      <View style={styles.answers}>
        {question.options.map((text, i) => (
          <AnswerButton
            key={text}
            letter={LETTERS[i]}
            text={text}
            status={statusFor(i, question.answer, picked)}
            disabled={picked !== null}
            onPress={() => onPick(i)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.panel,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    padding: 20,
    paddingLeft: 24,
    overflow: "hidden",
  },
  stripe: { position: "absolute", left: 0, top: 0, bottom: 0, width: 6 },
  chip: { fontFamily: fonts.display, fontSize: 12, letterSpacing: 2.2, textTransform: "uppercase" },
  prompt: { fontFamily: fonts.display, fontSize: 24, lineHeight: 30, color: colors.text, marginTop: 10 },
  answers: { gap: 12, marginTop: 18 },
});
