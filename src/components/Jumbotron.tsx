import { ReactNode } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "../theme";

// Brushed-metal frame with a black LED screen inside. Wrap any content in it.
export default function Jumbotron({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  return (
    <LinearGradient colors={colors.metal} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.frame, style]}>
      <View style={[styles.rivet, { left: 5 }]} />
      <View style={[styles.rivet, { right: 5 }]} />
      <LinearGradient colors={["#11151C", "#050608"]} style={styles.screen}>
        {children}
      </LinearGradient>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  frame: {
    padding: 8,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.6,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 14 },
    elevation: 12,
  },
  rivet: { position: "absolute", top: 3, width: 4, height: 4, borderRadius: 2, backgroundColor: "#C8CDD4" },
  screen: { borderRadius: 6, overflow: "hidden", borderWidth: 1, borderColor: "#000" },
});
