import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Jumbotron from "./Jumbotron";
import { colors, fonts, ledText } from "../theme";

interface Props {
  label: string; // small caption above the title
  title: string; // big LED headline
  message: string;
  busy?: boolean; // show a spinner (loading)
  action?: { text: string; onPress: () => void };
}

// The scoreboard screen shown instead of a question while questions are
// loading, when the request failed, or when no questions came back.
export default function StatusCard({ label, title, message, busy, action }: Props) {
  return (
    <View>
      <Jumbotron>
        <View style={styles.panel} accessibilityLiveRegion="polite">
          <Text style={styles.label}>{label}</Text>
          <Text style={[ledText, styles.title]}>{title}</Text>
          {busy && <ActivityIndicator color={colors.led} size="large" style={styles.spinner} />}
          <Text style={styles.message}>{message}</Text>
        </View>
      </Jumbotron>
      {action && (
        <Pressable
          onPress={action.onPress}
          accessibilityRole="button"
          style={({ pressed }) => [styles.btnWrap, pressed && { opacity: 0.85 }]}
        >
          <LinearGradient colors={["#FFCB5C", "#F09A00"]} style={styles.btn}>
            <Text style={styles.btnText}>{action.text}</Text>
          </LinearGradient>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { alignItems: "center", paddingVertical: 32, paddingHorizontal: 20 },
  label: { fontFamily: fonts.display, fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: colors.muted },
  title: { fontSize: 28, marginTop: 10, letterSpacing: 3, textAlign: "center" },
  spinner: { marginTop: 20 },
  message: {
    fontFamily: fonts.displayRegular,
    fontSize: 16,
    lineHeight: 23,
    color: colors.text,
    textAlign: "center",
    marginTop: 16,
    maxWidth: 380,
  },
  btnWrap: { marginTop: 22, borderRadius: 10, overflow: "hidden" },
  btn: { paddingVertical: 18, alignItems: "center" },
  btnText: { fontFamily: fonts.displayBold, fontSize: 20, letterSpacing: 3, textTransform: "uppercase", color: "#1B1000" },
});
