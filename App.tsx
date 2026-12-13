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
import { fetchAiRound } from "./src/data/aiTrivia";
import StatusCard from "./src/components/StatusCard";
import SourcePicker, { Source } from "./src/components/SourcePicker";
import { colors, fonts } from "./src/theme";

const ROUND_SIZE = 5;

type Phase = "loading" | "ready" | "error" | "empty";

function buzz(kind: "success" | "error") {
  if (Platform.OS === "web") return;
  void Haptics.notificationAsync(
    kind === "success" ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error,
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({ Oswald_400Regular, Oswald_600SemiBold, Oswald_700Bold, DotGothic16_400Regular });

  // 5 questions fetched fresh for every game: from Open Trivia DB (sports),
  // or written by Claude about the topic the player typed.
  const [source, setSource] = useState<Source>("classic");
  const [topic, setTopic] = useState("");
  const [round, setRound] = useState<RoundQuestion[]>([]);
  const [phase, setPhase] = useState<Phase>("loading");
  const [errorMessage, setErrorMessage] = useState<string | undefined>();
  const [retrying, setRetrying] = useState(false); // server said "too many requests"; waiting to retry
  const request = useRef<AbortController | null>(null); // the in-flight fetch, cancelled if replaced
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

  async function loadRound(from: Source = source, about: string = topic) {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setPhase("loading");
    setRetrying(false);
    setRound([]);
    setIndex(0);
    setPicked(null);
    setResults([]);
    setFinished(false);
    toTop();
    let result;
    try {
      result =
        from === "ai"
          ? await fetchAiRound(ROUND_SIZE, about, { signal: controller.signal })
          : await fetchRound(ROUND_SIZE, { signal: controller.signal, onRetry: () => setRetrying(true) });
    } catch {
      return; // cancelled because a newer request replaced this one
    }
    if (controller.signal.aborted) return;
    setRetrying(false);
    if (result.status === "ok") {
      setRound(result.questions);
      setPhase("ready");
    } else {
      setErrorMessage(result.status === "error" ? result.message : undefined);
      setPhase(result.status);
    }
  }

  function changeSource(next: Source) {
    setSource(next);
    void loadRound(next, topic);
  }

  function changeTopic(next: string) {
    setTopic(next);
    void loadRound("ai", next);
  }

  useEffect(() => {
    void loadRound();
    return () => request.current?.abort();
  }, []);

  function playAgain() {
    void loadRound();
  }

  // Until questions arrive the scoreboard shows an empty game of ROUND_SIZE.
  const total = round.length || ROUND_SIZE;
  const dots: DotState[] = Array.from({ length: total }, (_, i) =>
    i < results.length ? (results[i] ? "hit" : "miss") : i === index && !finished && question ? "now" : "todo",
  );

  if (!fontsLoaded) {
    return (
      <View style={[styles.root, styles.center]}>
        <ActivityIndicator color={colors.led} />
      </View>
    );
  }

  const correct = !!question && picked !== null && picked === question.answer;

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
              <Text style={styles.brandSub}>{source === "ai" ? "AI Trivia" : "Sports Trivia"}</Text>
            </View>

            <SourcePicker source={source} topic={topic} onChangeSource={changeSource} onSubmitTopic={changeTopic} />

            <ScoreBoard
              question={Math.min(index + 1, total)}
              total={total}
              score={score}
              dots={dots}
              remaining={total - results.length}
            />

            <View style={styles.gap} />

            {phase === "loading" ? (
              <StatusCard
                label="Pre-game"
                title={retrying ? "TIMEOUT" : "WARMING UP"}
                message={
                  retrying
                    ? "The question server is busy. Trying again in a few seconds…"
                    : source === "ai"
                      ? `The AI is writing ${ROUND_SIZE} questions about ${topic || "sports"}…`
                      : `Fetching ${ROUND_SIZE} sports questions…`
                }
                busy
              />
            ) : phase === "error" ? (
              <StatusCard
                label="Delay of game"
                title="NO SIGNAL"
                message={errorMessage ?? "We couldn't reach the question server. Check your connection and try again."}
                action={{ text: "Try again", onPress: playAgain }}
              />
            ) : phase === "empty" || !question ? (
              <StatusCard
                label="Empty bench"
                title="NO QUESTIONS"
                message="The question server didn't send any questions this time."
                action={{ text: "Try again", onPress: playAgain }}
              />
            ) : finished ? (
              <ResultCard score={score} total={round.length} onPlayAgain={playAgain} />
            ) : (
              <>
                <QuestionCard key={`${index}-${question.prompt}`} question={question} picked={picked} onPick={pick} />
                {picked !== null && (
                  <FeedbackBanner
                    correct={correct}
                    word={correct ? LEAGUES[question.league].cheer : LEAGUES[question.league].miss}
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
