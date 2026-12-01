// Terminal configuration settings
export const terminalConfig = {
  // Feature flag
  enabled: process.env.ENABLE_TERMINAL_LANDING === "true",

  // Appearance
  fontSize: 14,
  fontFamily: "var(--mono-font, monospace)",
  cursorBlink: true,

  // Commands
  welcomeMessage: "q//os ready. Leave a hot take:",

  // Command history limit
  maxHistorySize: 50,

  // System
  promptSymbol: "❯ ",
  loadingText: "⟳ loading...",
};

// Available terminal commands
export const availableCommands = ["h", "hot", "clear"];

// Command help text
export const commandDescriptions: Record<string, string> = {
  h: 'Open "Hot board" mode',
  hot: 'Open "Hot board" mode',
  clear: "Clear the terminal",
};
