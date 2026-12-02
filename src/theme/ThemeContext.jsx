import { createContext, useContext, useState } from "react";

/* ============================================================
   DESIGN CONCEPT — "Signal Room"
   A job hunt is you scanning for signals from companies. The UI
   leans mission-control: a deep navy field with soft radar-glow
   blobs, glass panels for navigation, solid panels for dense
   data (tables don't get glass — you need full contrast to read
   rows quickly). Two typefaces: Space Grotesk for headings/
   numbers, Inter for body. Status colors run a deliberate
   cold → warm spectrum (rejected = cold red, selected = warm
   teal) instead of arbitrary defaults.
   ============================================================ */

export const THEMES = {
  dark: {
    bg: "#0A0E16",
    blobA: "#3B5BFF",
    blobB: "#FF9D4D",
    blobC: "#1FC8C0",
    glass: "rgba(18, 24, 38, 0.55)",
    glassBorder: "rgba(255,255,255,0.08)",
    panelSolid: "#111826",
    panelBorder: "rgba(255,255,255,0.07)",
    text: "#EDF1F7",
    textDim: "#9AA5B8",
    textFaint: "#616E85",
    accent: "#FF9D4D",
    accentSoft: "rgba(255,157,77,0.14)",
    track: "rgba(255,255,255,0.08)",
  },
  light: {
    bg: "#F3F5FA",
    blobA: "#C7D2FE",
    blobB: "#FFD6B0",
    blobC: "#BEEDE9",
    glass: "rgba(255,255,255,0.6)",
    glassBorder: "rgba(15,23,42,0.06)",
    panelSolid: "#FFFFFF",
    panelBorder: "rgba(15,23,42,0.08)",
    text: "#131826",
    textDim: "#5B6478",
    textFaint: "#8891A3",
    accent: "#E07A2C",
    accentSoft: "rgba(224,122,44,0.10)",
    track: "rgba(15,23,42,0.06)",
  },
};

const ThemeContext = createContext(null);

// Wrap the whole app (App.jsx / DashboardLayout.jsx) in this once.
// Every component below reads tokens via useTheme(), so the toggle
// in Topbar repaints the entire app in one place, no prop drilling.
export function ThemeProvider({ children }) {
  const [mode, setMode] = useState("dark");
  const toggle = () => setMode((m) => (m === "dark" ? "light" : "dark"));
  const value = { mode, t: THEMES[mode], toggle };
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx; // { mode, t, toggle }
}
