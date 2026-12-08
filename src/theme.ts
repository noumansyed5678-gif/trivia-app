// Shared colours and font names for every component.
export const colors = {
  night: "#05080F",
  panel: "rgba(8, 12, 20, 0.92)",
  led: "#FFB627",
  ledGlow: "rgba(255, 160, 20, 0.85)",
  ledDim: "rgba(255, 182, 39, 0.18)",
  good: "#2FE07A",
  goodDark: "#0F7A3A",
  bad: "#FF4B4B",
  badDark: "#7A1212",
  text: "#F4F6FA",
  muted: "#9AA6B8",
  metal: ["#5A606A", "#23272E", "#3C424B", "#16191E"] as const,
};

export const fonts = {
  display: "Oswald_600SemiBold",
  displayBold: "Oswald_700Bold",
  displayRegular: "Oswald_400Regular",
  led: "DotGothic16_400Regular",
};

export const ledText = {
  fontFamily: fonts.led,
  color: colors.led,
  textShadowColor: colors.ledGlow,
  textShadowRadius: 10,
  textShadowOffset: { width: 0, height: 0 },
} as const;
