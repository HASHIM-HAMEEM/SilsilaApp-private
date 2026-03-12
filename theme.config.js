/** @type {const} */
// Notion-inspired design tokens
// Light: off-white #F7F7F5 bg, pure white surface, #37352F text, #9B9A97 muted, #E9E9E7 border
// Dark: #191919 bg, #1F1F1F surface, #EFEFEF text, #6B6B6B muted, #2F2F2F border
const themeColors = {
  // Brand accent — calm forest green (used sparingly)
  primary:      { light: '#2D6A4F', dark: '#52B788' },
  primaryMuted: { light: '#EAF3EE', dark: '#1A2E25' },

  // Page backgrounds
  background:   { light: '#F7F7F5', dark: '#191919' },
  surface:      { light: '#FFFFFF', dark: '#1F1F1F' },
  surface2:     { light: '#EFEFED', dark: '#2A2A2A' },

  // Text
  foreground:   { light: '#37352F', dark: '#EFEFEF' },
  muted:        { light: '#9B9A97', dark: '#6B6B6B' },

  // Borders & dividers — very subtle
  border:       { light: '#E9E9E7', dark: '#2F2F2F' },

  // Semantic
  success:      { light: '#0F7B6C', dark: '#4CC38A' },
  warning:      { light: '#AD5700', dark: '#F5A623' },
  error:        { light: '#C0392B', dark: '#E74C3C' },
  info:         { light: '#0B6E99', dark: '#4AACCC' },

  // Tab tint
  tint:         { light: '#2D6A4F', dark: '#52B788' },
};

module.exports = { themeColors };
