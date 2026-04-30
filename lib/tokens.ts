export const tokens = {
  colors: {
    bg: {
      primary: "#0a0a0a",
      secondary: "#111111",
      card: "#1a1a1a",
      cardHover: "#1e1e1e",
    },
    border: {
      default: "#2a2a2a",
      subtle: "#1f1f1f",
    },
    text: {
      primary: "#ffffff",
      secondary: "#a0a0a0",
      muted: "#666666",
      placeholder: "#555555",
    },
    accent: {
      yellow: "#f5c518",
      yellowDim: "rgba(245, 197, 24, 0.1)",
      purple: "#7c3aed",
      purpleLight: "#a78bfa",
      purpleDim: "rgba(124, 58, 237, 0.1)",
      green: "#10b981",
      greenLight: "#34d399",
      greenDim: "rgba(16, 185, 129, 0.1)",
      red: "#c41212",
      redLight: "#f87171",
      redDim: "rgba(196, 18, 18, 0.1)",
      blue: "#3b82f6",
      blueLight: "#60a5fa",
      blueDim: "rgba(59, 130, 246, 0.1)",
    },
  },
  typography: {
    fontDisplay: "'Space Grotesk', system-ui, sans-serif",
    fontBody: "'Inter', system-ui, sans-serif",
    sizes: {
      xs: "0.75rem",    // 12px
      sm: "0.875rem",   // 14px
      base: "1rem",     // 16px
      lg: "1.25rem",    // 20px
      xl: "1.5rem",     // 24px
      "2xl": "2rem",    // 32px
      "3xl": "3rem",    // 48px
      "4xl": "4rem",    // 64px
    },
    weights: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
    },
  },
  spacing: {
    sectionDesktop: "5rem",   // 80px
    sectionMobile: "3rem",    // 48px
    maxWidth: "1200px",
    containerPadding: "1.5rem",
  },
  radius: {
    sm: "4px",
    md: "8px",
    lg: "12px",
    xl: "16px",
    pill: "9999px",
  },
  shadows: {
    card: "0 1px 3px rgba(0, 0, 0, 0.4)",
    cardHover: "0 8px 32px rgba(0, 0, 0, 0.4)",
    glowYellow: "0 0 40px rgba(245, 197, 24, 0.15)",
    glowPurple: "0 0 40px rgba(124, 58, 237, 0.15)",
    glowGreen: "0 0 40px rgba(16, 185, 129, 0.15)",
  },
  animation: {
    entrance: { y: 24, opacity: 0, duration: 0.5 },
    staggerDelay: 0.1,
    transition: "0.2s ease",
  },
} as const;

export type TokenColor = keyof typeof tokens.colors.accent;
