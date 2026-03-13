/** @type {const} */
const themeColors = {
  // Islamic green as primary accent
  primary:      { light: '#1B6B3A', dark: '#2E9E5B', desert: '#B5651D', midnight: '#2DD4BF' },
  // Muted primary for backgrounds/chips
  primaryMuted: { light: '#EAF4EE', dark: '#1A2E20', desert: '#F9EDD8', midnight: '#0E2A28' },
  // Gold accent for highlights
  accent:       { light: '#C9A84C', dark: '#E2C06A', desert: '#D4A017', midnight: '#A78BFA' },
  // Background
  background:   { light: '#F8F7F4', dark: '#141210', desert: '#FAF3E0', midnight: '#0D0D0F' },
  // Card/elevated surface
  surface:      { light: '#FFFFFF', dark: '#1E1C18', desert: '#FFF8ED', midnight: '#141418' },
  // Slightly elevated surface
  surface2:     { light: '#F0EDE8', dark: '#2A2820', desert: '#F5EAD0', midnight: '#1C1C22' },
  // Primary text
  foreground:   { light: '#2C2A26', dark: '#EEECE8', desert: '#3D2B1F', midnight: '#E8E6F0' },
  // Secondary / muted text
  muted:        { light: '#7A7570', dark: '#9A9590', desert: '#8C6E5A', midnight: '#8884A0' },
  // Hairline border
  border:       { light: '#E8E5DF', dark: '#38352E', desert: '#E8D8BE', midnight: '#252530' },
  // Status colors
  success:      { light: '#1B6B3A', dark: '#2E9E5B', desert: '#2E7D32', midnight: '#2DD4BF' },
  warning:      { light: '#C9A84C', dark: '#E2C06A', desert: '#D4A017', midnight: '#FBBF24' },
  error:        { light: '#C0392B', dark: '#E74C3C', desert: '#C0392B', midnight: '#F87171' },
  info:         { light: '#1B6B3A', dark: '#2E9E5B', desert: '#B5651D', midnight: '#2DD4BF' },
  // Tint for tab bar active state
  tint:         { light: '#1B6B3A', dark: '#2E9E5B', desert: '#B5651D', midnight: '#2DD4BF' },
  // Text color on top of primary background (always legible on primary)
  onPrimary:    { light: '#FFFFFF', dark: '#FFFFFF', desert: '#FFFFFF', midnight: '#0D0D0F' },
  // Text color on top of accent/gold background
  onAccent:     { light: '#FFFFFF', dark: '#0D0D0F', desert: '#FFFFFF', midnight: '#0D0D0F' },
};

module.exports = { themeColors };
