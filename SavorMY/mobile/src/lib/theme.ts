export type AppTheme = {
  isDark: boolean;
  bg: string;
  card: string;
  text: string;
  subtext: string;
  border: string;
  primary: string;
};

export const lightTheme: AppTheme = {
  isDark: false,
  bg: "#FFFFFF",
  card: "#F5F5F5",
  text: "#111111",
  subtext: "#555555",
  border: "#E6E6E6",
  primary: "#111111",
};

export const darkTheme: AppTheme = {
  isDark: true,
  bg: "#0B0B0B",
  card: "#151515",
  text: "#F2F2F2",
  subtext: "#B6B6B6",
  border: "#2A2A2A",
  primary: "#FFFFFF",
};
