import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Appearance, View, useColorScheme as useSystemColorScheme } from "react-native";
import { colorScheme as nativewindColorScheme, vars } from "nativewind";

import { SchemeColors, THEME_META, type ColorScheme } from "@/constants/theme";

const THEME_STORAGE_KEY = "@silsila_theme";

type ThemeContextValue = {
  colorScheme: ColorScheme;
  setColorScheme: (scheme: ColorScheme) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useSystemColorScheme() ?? "light";
  const [colorScheme, setColorSchemeState] = useState<ColorScheme>(systemScheme);
  const [loaded, setLoaded] = useState(false);

  // Load persisted theme on mount
  useEffect(() => {
    AsyncStorage.getItem(THEME_STORAGE_KEY)
      .then((saved) => {
        const valid: ColorScheme[] = ["light", "dark", "desert", "midnight"];
        if (saved && valid.includes(saved as ColorScheme)) {
          setColorSchemeState(saved as ColorScheme);
        }
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);

  const applyScheme = useCallback((scheme: ColorScheme) => {
    const meta = THEME_META[scheme];
    // NativeWind only understands "light" | "dark" — map accordingly
    nativewindColorScheme.set(meta.isDark ? "dark" : "light");
    Appearance.setColorScheme?.(meta.isDark ? "dark" : "light");
    if (typeof document !== "undefined") {
      const root = document.documentElement;
      root.dataset.theme = scheme;
      root.classList.toggle("dark", meta.isDark);
      const palette = SchemeColors[scheme];
      Object.entries(palette).forEach(([token, value]) => {
        root.style.setProperty(`--color-${token}`, value);
      });
    }
  }, []);

  const setColorScheme = useCallback(
    (scheme: ColorScheme) => {
      setColorSchemeState(scheme);
      applyScheme(scheme);
      AsyncStorage.setItem(THEME_STORAGE_KEY, scheme).catch(() => {});
    },
    [applyScheme],
  );

  useEffect(() => {
    if (loaded) applyScheme(colorScheme);
  }, [applyScheme, colorScheme, loaded]);

  const themeVariables = useMemo(() => {
    const p = SchemeColors[colorScheme];
    return vars(
      Object.fromEntries(Object.entries(p).map(([k, v]) => [`color-${k}`, v])) as Record<string, string>,
    );
  }, [colorScheme]);

  const value = useMemo(
    () => ({ colorScheme, setColorScheme }),
    [colorScheme, setColorScheme],
  );

  return (
    <ThemeContext.Provider value={value}>
      <View style={[{ flex: 1 }, themeVariables]}>{children}</View>
    </ThemeContext.Provider>
  );
}

export function useThemeContext(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useThemeContext must be used within ThemeProvider");
  }
  return ctx;
}
