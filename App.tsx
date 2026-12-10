import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Platform, ScrollView, ScrollViewInstance, StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";
import { useFonts, Oswald_400Regular, Oswald_600SemiBold, Oswald_700Bold } from "@expo-google-fonts/oswald";
import { DotGothic16_400Regular } from "@expo-google-fonts/dotgothic16";

import StadiumBackground from "./src/components/StadiumBackground";
import ScoreBoard, { DotState } from "./src/components/ScoreBoard";
import QuestionCard from "./src/components/QuestionCard";
import FeedbackBanner from "./src/components/FeedbackBanner";
import ResultCard from "./src/components/ResultCard";
import { LEAGUES, RoundQuestion } from "./src/data/questions";
import { fetchRound } from "./src/data/openTrivia";
import { colors, fonts } from "./src/theme";

const ROUND_SIZE = 5;

function buzz(kind: "success" | "error") {
  if (Platform.OS === "web") return;
  void Haptics.notificationAsync(
    kind === "success" ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error,
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({ Oswald_400Regular, Oswald_600SemiBold, Oswald_700Bold, DotGothic16_400Regular });

  // 5 sports questions from Open Trivia DB (built-in bank if offline).
  const [round, setRound] = useState<RoundQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [results, setResults] = useState<boolean[]>([]); // true = right, one entry per answered question
  const [finished, setFinished] = useState(false);

  const question = round[index];
  // Score is counted from the results, so it only rises on a right answer
  // and can never be counted twice for the same question.
  const score = results.filter(Boolean).length;

  const scrollRef = useRef<ScrollViewInstance>(null);
  const toTop = () => scrollRef.current?.scrollTo({ y: 0, animated: true });

  function pick(i: number) {
    if (picked !== null) return; // one answer per question
    const correct = i === question.answer;
    setPicked(i);
    setResults((r) => (r.length > index ? r : [...r, correct]));
    buzz(correct ? "success" : "error");
  }

  function next() {
    if (index + 1 >= round.length) {
      setFinished(true);
    } else {
      setIndex(index + 1);
      setPicked(null);
    }
    toTop();
  }

  async function loadRound() {
    setLoading(true);
    const nextRound = await fetchRound(ROUND_SIZE);
    setRound(nextRound);
    setIndex(0);
    setPicked(null);
    setResults([]);
    setFinished(false);
    setLoading(false);
    toTop();
  }

  useEffect(() => {
    void loadRound();
  }, []);

  function playAgain() {
    void loadRound();
  }

  const dots: DotState[] = round.map((_, i) =>
    i < results.length ? (results[i] ? "hit" : "miss") : i === index && !finished ? "now" : "todo",
  );

  if (!fontsLoaded || loading || !question) {
    return (
      <View style={[styles.root, styles.center]}>
        <ActivityIndicator color={colors.led} />
      </View>
    );
  }

  const league = LEAGUES[question.league];
  const correct = picked !== null && picked === question.answer;

  return (
    <SafeAreaProvider>
      <View style={styles.root}>
        <StatusBar style="light" />
        <StadiumBackground />
        <SafeAreaView style={styles.safe}>
          <ScrollView ref={scrollRef} contentContainerStyle={styles.content}>
            <View style={styles.brandRow}>
              <View style={styles.ball}>
                <Text style={styles.ballText}>O</Text>
              </View>
              <Text style={styles.brand}>Overtime</Text>
              <Text style={styles.brandSub}>Sports Trivia</Text>
            </View>

            <ScoreBoard
              question={Math.min(index + 1, round.length)}
              total={round.length}
              score={score}
              dots={dots}
              remaining={round.length - results.length}
            />

            <View style={styles.gap} />

            {finished ? (
              <ResultCard score={score} total={round.length} onPlayAgain={playAgain} />
            ) : (
              <>
                <QuestionCard key={`${index}-${question.prompt}`} question={question} picked={picked} onPick={pick} />
                {picked !== null && (
                  <FeedbackBanner
                    correct={correct}
                    word={correct ? league.cheer : league.miss}
                    answer={question.options[question.answer]}
                    isLast={index + 1 >= round.length}
                    onNext={next}
                  />
                )}
              </>
            )}
          </ScrollView>
        </SafeAreaView>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.night },
  center: { alignItems: "center", justifyContent: "center" },
  safe: { flex: 1 },
  content: { padding: 16, paddingBottom: 40, width: "100%", maxWidth: 560, alignSelf: "center" },
  brandRow: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 14, marginTop: 14 },
  ball: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#F0A000",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#FFAA1E",
    shadowOpacity: 0.7,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
  },
  ballText: { fontFamily: fonts.displayBold, color: "#1A1000", fontSize: 16 },
  brand: { fontFamily: fonts.displayBold, color: colors.text, fontSize: 20, letterSpacing: 3, textTransform: "uppercase" },
  brandSub: { fontFamily: fonts.displayRegular, color: colors.muted, fontSize: 13, letterSpacing: 2, textTransform: "uppercase", marginTop: 3 },
  gap: { height: 16 },
});
