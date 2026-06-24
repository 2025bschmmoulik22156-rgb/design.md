---
name: Pramods AI Art - The Forge Design System
colors:
  surface: "#0A0B10"
  surface-dim: "#08080C"
  surface-bright: "#24252B"
  surface-container-lowest: "#050508"
  surface-container-low: "#111218"
  surface-container: "#1A1B23"
  surface-container-high: "#23242E"
  surface-container-highest: "#2C2D3A"
  on-surface: "#E0E1E6"
  on-surface-variant: "#A0A2A8"
  inverse-surface: "#E0E1E6"
  inverse-on-surface: "#1A1B23"
  outline: "#4A4C56"
  outline-variant: "#2A2C36"
  primary: "#E04F2F"
  on-primary: "#FFFFFF"
  primary-container: "#3C1D18"
  on-primary-container: "#FFD9D1"
  secondary: "#DFB341"
  on-secondary: "#33260A"
  secondary-container: "#503D12"
  on-secondary-container: "#FFE299"
  tertiary: "#9B7DE5"
  on-tertiary: "#20133A"
  tertiary-container: "#3D2A68"
  on-tertiary-container: "#E8DCFF"
  error: "#FF897D"
  on-error: "#400000"
  error-container: "#93000A"
  on-error-container: "#FFDAD6"
  background: "#0A0B10"
  on-background: "#E0E1E6"
  surface-variant: "#23242E"
typography:
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 64px
    fontWeight: "700"
    lineHeight: 72px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 40px
    fontWeight: "600"
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: "600"
    lineHeight: 36px
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: "400"
    lineHeight: 28px
    letterSpacing: 0em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 24px
    letterSpacing: 0em
  label-md:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: "500"
    lineHeight: 20px
    letterSpacing: 0.05em
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 32px
  margin-mobile: 24px
  margin-desktop: 80px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 16px
    height: 56px
  button-primary-hover:
    backgroundColor: "{colors.primary-container}"
  button-secondary:
    backgroundColor: "{colors.surface-container-high}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 16px
    height: 56px
  button-secondary-hover:
    backgroundColor: "{colors.surface-container-highest}"
  card-glass:
    backgroundColor: rgba(26, 27, 35, 0.4)
    rounded: "{rounded.lg}"
    padding: "{spacing.gutter}"
  input-field:
    backgroundColor: "{colors.surface-container-lowest}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.DEFAULT}"
    padding: 16px
  sidebar:
    backgroundColor: "{colors.surface-container}"
    padding: 24px
  brand-accent:
    textColor: "{colors.secondary}"
---

## Brand & Style
