export const themeColors: {
  primary:      { light: string; dark: string; desert: string; midnight: string };
  primaryMuted: { light: string; dark: string; desert: string; midnight: string };
  accent:       { light: string; dark: string; desert: string; midnight: string };
  background:   { light: string; dark: string; desert: string; midnight: string };
  surface:      { light: string; dark: string; desert: string; midnight: string };
  surface2:     { light: string; dark: string; desert: string; midnight: string };
  foreground:   { light: string; dark: string; desert: string; midnight: string };
  muted:        { light: string; dark: string; desert: string; midnight: string };
  border:       { light: string; dark: string; desert: string; midnight: string };
  success:      { light: string; dark: string; desert: string; midnight: string };
  warning:      { light: string; dark: string; desert: string; midnight: string };
  error:        { light: string; dark: string; desert: string; midnight: string };
  info:         { light: string; dark: string; desert: string; midnight: string };
  tint:         { light: string; dark: string; desert: string; midnight: string };
  onPrimary:    { light: string; dark: string; desert: string; midnight: string };
  onAccent:     { light: string; dark: string; desert: string; midnight: string };
};

declare const themeConfig: {
  themeColors: typeof themeColors;
};

export default themeConfig;
