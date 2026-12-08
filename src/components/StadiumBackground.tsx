import { memo } from "react";
import { StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

// Night-game stadium: floodlights, a dotted crowd, ad boards and a mowed pitch.
// Crowd dots come from a fixed seed so the backdrop never jumps between renders.
const CROWD_COLORS = ["#C94A4A", "#3E6FD8", "#E8C46A", "#DADADA", "#6B7488", "#2E3A52"];
const crowd = (() => {
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  return Array.from({ length: 220 }, () => ({
    left: `${rand() * 100}%` as const,
    top: `${rand() * 100}%` as const,
    color: CROWD_COLORS[Math.floor(rand() * CROWD_COLORS.length)],
    size: 2 + rand() * 2.5,
    opacity: 0.25 + rand() * 0.5,
  }));
})();

const STRIPES = 10;

function StadiumBackground() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <LinearGradient colors={["#16233A", "#0A1220", "#05080F"]} style={StyleSheet.absoluteFill} />

      {/* Floodlight banks and their beams */}
      {(["left", "right"] as const).map((side) => (
        <View key={side} style={[styles.tower, side === "left" ? styles.towerLeft : styles.towerRight]}>
          <LinearGradient
            colors={["rgba(225,235,255,0.22)", "rgba(225,235,255,0.06)", "transparent"]}
            style={[styles.beam, { transform: [{ rotate: side === "left" ? "-28deg" : "28deg" }] }]}
          />
          <View style={styles.glow} />
          <View style={styles.bank}>
            {Array.from({ length: 12 }, (_, i) => (
              <View key={i} style={styles.bulb} />
            ))}
          </View>
        </View>
      ))}

      {/* Crowd */}
      <View style={styles.crowd}>
        <LinearGradient colors={["#0B0F18", "#1D2433", "#10151F"]} style={StyleSheet.absoluteFill} />
        {crowd.map((d, i) => (
          <View
            key={i}
            style={{
              position: "absolute",
              left: d.left,
              top: d.top,
              width: d.size,
              height: d.size,
              borderRadius: d.size,
              backgroundColor: d.color,
              opacity: d.opacity,
            }}
          />
        ))}
      </View>

      {/* LED ad boards */}
      <View style={styles.adboard}>
        {["#B8841C", "#1F4FA8", "#8E9299", "#B8841C", "#1F4FA8", "#8E9299"].map((c, i) => (
          <View key={i} style={{ flex: 1, backgroundColor: c }} />
        ))}
      </View>

      {/* Pitch with mowing stripes and markings */}
      <View style={styles.pitch}>
        <View style={styles.stripes}>
          {Array.from({ length: STRIPES }, (_, i) => (
            <View key={i} style={{ flex: 1, backgroundColor: i % 2 ? "#256B33" : "#2C7A3B" }} />
          ))}
        </View>
        <View style={styles.touchline} />
        <View style={styles.halfway} />
        <View style={styles.circle} />
        <LinearGradient colors={["rgba(255,255,230,0.18)", "transparent"]} style={StyleSheet.absoluteFill} />
      </View>

      {/* Darken the middle so the game UI stays readable */}
      <LinearGradient
        colors={["rgba(5,8,15,0.15)", "rgba(5,8,15,0.55)", "rgba(5,8,15,0.35)"]}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}

export default memo(StadiumBackground);

const styles = StyleSheet.create({
  tower: { position: "absolute", top: -16, width: 120, alignItems: "center" },
  towerLeft: { left: -10 },
  towerRight: { right: -10 },
  bank: {
    width: 84,
    height: 30,
    borderRadius: 3,
    backgroundColor: "#1C2230",
    flexDirection: "row",
    flexWrap: "wrap",
    padding: 3,
    gap: 3,
    justifyContent: "center",
    alignContent: "center",
  },
  bulb: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#FFFDF0",
    shadowColor: "#FFF6C9",
    shadowOpacity: 1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 0 },
  },
  glow: {
    position: "absolute",
    top: -30,
    width: 150,
    height: 90,
    borderRadius: 75,
    backgroundColor: "rgba(255,250,225,0.12)",
  },
  beam: { position: "absolute", top: 20, width: 160, height: 520, borderTopLeftRadius: 80, borderTopRightRadius: 80 },
  crowd: { position: "absolute", left: 0, right: 0, top: "16%", height: "26%", overflow: "hidden" },
  adboard: { position: "absolute", left: 0, right: 0, top: "42%", height: 10, flexDirection: "row", opacity: 0.75 },
  pitch: { position: "absolute", left: 0, right: 0, top: "43.5%", bottom: 0, overflow: "hidden" },
  stripes: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, flexDirection: "row" },
  touchline: { position: "absolute", left: "6%", right: "6%", top: 14, bottom: -20, borderWidth: 3, borderColor: "rgba(255,255,255,0.5)" },
  halfway: { position: "absolute", left: "50%", marginLeft: -1.5, width: 3, top: 14, bottom: 0, backgroundColor: "rgba(255,255,255,0.5)" },
  circle: {
    position: "absolute",
    left: "50%",
    top: "38%",
    width: 140,
    height: 140,
    marginLeft: -70,
    marginTop: -70,
    borderRadius: 70,
    borderWidth: 3,
    borderColor: "rgba(255,255,255,0.5)",
  },
});
