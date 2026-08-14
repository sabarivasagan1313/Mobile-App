export const radii = { xs: 6, sm: 10, md: 14, lg: 20, xl: 28, pill: 999 };

export const typography = {
  h1: { fontSize: 24, fontWeight: "700" as const },
  h2: { fontSize: 19, fontWeight: "700" as const },
  body: { fontSize: 15, fontWeight: "400" as const },
  bodyMedium: { fontSize: 15, fontWeight: "600" as const },
  caption: { fontSize: 12.5, fontWeight: "400" as const },
  tiny: { fontSize: 11, fontWeight: "500" as const },
};

export interface Palette {
  bg: string;
  bgElevated: string;
  headerBg: string;
  primary: string;
  primarySoft: string;
  accent: string;
  bubbleOut: string;
  bubbleIn: string;
  bubbleInBorder: string;
  text: string;
  textDim: string;
  textFaint: string;
  textInverse: string;
  danger: string;
  divider: string;
  glass: string;
  overlay: string;
  online: string;
  white: string;
}

export const darkPalette: Palette = {
  bg: "#0B1210",
  bgElevated: "#101B18",
  headerBg: "#0F1C18",
  primary: "#12B886",
  primarySoft: "rgba(18,184,134,0.16)",
  accent: "#F5A623",
  bubbleOut: "#1F6F5C",
  bubbleIn: "#182420",
  bubbleInBorder: "rgba(255,255,255,0.06)",
  text: "#EAF6F1",
  textDim: "#9FB6AE",
  textFaint: "#6C8880",
  textInverse: "#0B1210",
  danger: "#E5484D",
  divider: "rgba(255,255,255,0.08)",
  glass: "rgba(255,255,255,0.06)",
  overlay: "rgba(4,10,8,0.72)",
  online: "#12B886",
  white: "#FFFFFF",
};

export const lightPalette: Palette = {
  bg: "#F4F7F5",
  bgElevated: "#FFFFFF",
  headerBg: "#0B7A5A",
  primary: "#0B9E76",
  primarySoft: "rgba(11,158,118,0.12)",
  accent: "#E08A00",
  bubbleOut: "#D6F3E6",
  bubbleIn: "#FFFFFF",
  bubbleInBorder: "rgba(0,0,0,0.06)",
  text: "#101B18",
  textDim: "#5B6E68",
  textFaint: "#8FA39D",
  textInverse: "#FFFFFF",
  danger: "#D8393E",
  divider: "rgba(0,0,0,0.08)",
  glass: "rgba(0,0,0,0.045)",
  overlay: "rgba(10,20,17,0.55)",
  online: "#0B9E76",
  white: "#FFFFFF",
};
