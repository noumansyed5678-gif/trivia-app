import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { colors, fonts } from "../theme";

export type Source = "classic" | "ai";

interface Props {
  source: Source;
  topic: string;
  onChangeSource: (source: Source) => void;
  onSubmitTopic: (topic: string) => void; // starts a new AI round about this topic
}

const TABS: { id: Source; label: string }[] = [
  { id: "classic", label: "Trivia DB" },
  { id: "ai", label: "✨ AI Questions" },
];

// Chooses where questions come from. In AI mode the player can type a topic
// (e.g. "NBA in the 90s") and the AI writes a round about it.
export default function SourcePicker({ source, topic, onChangeSource, onSubmitTopic }: Props) {
  const [draft, setDraft] = useState(topic);
  useEffect(() => setDraft(topic), [topic]);
  const submit = () => onSubmitTopic(draft.trim());

  return (
    <View style={styles.wrap}>
      <View style={styles.tabs} accessibilityRole="tablist">
        {TABS.map((t) => {
          const active = t.id === source;
          return (
            <Pressable
              key={t.id}
              onPress={() => !active && onChangeSource(t.id)}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              style={[styles.tab, active && styles.tabActive]}
            >
              <Text style={[styles.tabText, active && styles.tabTextActive]}>{t.label}</Text>
            </Pressable>
          );
        })}
      </View>
      {source === "ai" && (
        <View style={styles.topicRow}>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            onSubmitEditing={submit}
            placeholder="Any topic, e.g. NBA in the 90s"
            placeholderTextColor={colors.muted}
            maxLength={80}
            returnKeyType="go"
            accessibilityLabel="Trivia topic"
            style={styles.input}
          />
          <Pressable
            onPress={submit}
            accessibilityRole="button"
            style={({ pressed }) => [styles.go, pressed && { opacity: 0.85 }]}
          >
            <Text style={styles.goText}>Go</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 14, gap: 10 },
  tabs: {
    flexDirection: "row",
    backgroundColor: colors.panel,
    borderRadius: 10,
    padding: 4,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  tab: { flex: 1, paddingVertical: 9, borderRadius: 7, alignItems: "center" },
  tabActive: { backgroundColor: colors.led },
  tabText: { fontFamily: fonts.display, fontSize: 14, letterSpacing: 2, textTransform: "uppercase", color: colors.muted },
  tabTextActive: { color: "#1B1000" },
  topicRow: { flexDirection: "row", gap: 8 },
  input: {
    flex: 1,
    backgroundColor: colors.panel,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.ledDim,
    paddingHorizontal: 14,
    paddingVertical: 11,
    color: colors.text,
    fontFamily: fonts.displayRegular,
    fontSize: 16,
  },
  go: { backgroundColor: colors.led, borderRadius: 10, paddingHorizontal: 20, justifyContent: "center" },
  goText: { fontFamily: fonts.displayBold, fontSize: 16, letterSpacing: 2, textTransform: "uppercase", color: "#1B1000" },
});
