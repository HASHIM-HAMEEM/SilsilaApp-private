import { Platform } from "react-native";

import themeConfig from "@/theme.config";

export type ColorScheme = "light" | "dark" | "desert" | "midnight";

/** Metadata for each theme — used by the theme picker UI */
export const THEME_META: Record<ColorScheme, { label: string; description: string; isDark: boolean }> = {
  light:    { label: "Ivory",        description: "Clean off-white, Islamic green",   isDark: false },
  dark:     { label: "Charcoal",     description: "Warm dark, soft green glow",       isDark: true  },
  desert:   { label: "Desert Gold",  description: "Sand & amber, parchment tones",    isDark: false },
  midnight: { label: "Midnight Ink", description: "Deep black, teal & violet",        isDark: true  },
};

export const ThemeColors = themeConfig.themeColors;

type ThemeColorTokens = typeof ThemeColors;
type ThemeColorName = keyof ThemeColorTokens;
type SchemePalette = Record<ColorScheme, Record<ThemeColorName, string>>;
type SchemePaletteItem = SchemePalette[ColorScheme];

function buildSchemePalette(colors: ThemeColorTokens): SchemePalette {
  const palette = {
    light:    {} as Record<ThemeColorName, string>,
    dark:     {} as Record<ThemeColorName, string>,
    desert:   {} as Record<ThemeColorName, string>,
    midnight: {} as Record<ThemeColorName, string>,
  };

  (Object.keys(colors) as ThemeColorName[]).forEach((name) => {
    const swatch = colors[name];
    palette.light[name]    = swatch.light;
    palette.dark[name]     = swatch.dark;
    palette.desert[name]   = swatch.desert;
    palette.midnight[name] = swatch.midnight;
  });

  return palette;
}

export const SchemeColors = buildSchemePalette(ThemeColors);

type RuntimePalette = SchemePaletteItem & {
  text: string;
  background: string;
  tint: string;
  icon: string;
  tabIconDefault: string;
  tabIconSelected: string;
  border: string;
};

function buildRuntimePalette(scheme: ColorScheme): RuntimePalette {
  const base = SchemeColors[scheme];
  return {
    ...base,
    text: base.foreground,
    background: base.background,
    tint: base.primary,
    icon: base.muted,
    tabIconDefault: base.muted,
    tabIconSelected: base.primary,
    border: base.border,
  };
}

export const Colors = {
  light:    buildRuntimePalette("light"),
  dark:     buildRuntimePalette("dark"),
  desert:   buildRuntimePalette("desert"),
  midnight: buildRuntimePalette("midnight"),
} satisfies Record<ColorScheme, RuntimePalette>;

export type ThemeColorPalette = (typeof Colors)[ColorScheme];

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
