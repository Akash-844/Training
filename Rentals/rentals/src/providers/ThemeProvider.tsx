"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode
} from "react";

// Define the available themes
type Theme = "light" | "dark" | "system";

// Define what the context provides
type ThemeContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

// Create a global theme context
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Default theme when localStorage is unavailable
let fallbackTheme: Theme = "light";

// Get the saved theme from localStorage
function getSnapshot(): Theme {
  try {
    const savedTheme = localStorage.getItem("theme");

    // Check whether the saved theme is valid
    if (
      savedTheme === "light" ||
      savedTheme === "dark" ||
      savedTheme === "system"
    ) {
      return savedTheme;
    }
  } catch {
    // localStorage might be unavailable
    return fallbackTheme;
  }

  return fallbackTheme;
}

// Default theme during server rendering
function getServerSnapshot(): Theme {
  return "light";
}

// Listen for theme changes
function subscribe(callback: () => void) {
  // Listen for changes in the current browser tab
  window.addEventListener("theme-change", callback);

  // Listen for localStorage changes from other tabs
  window.addEventListener("storage", callback);

  // Remove listeners when they are no longer needed
  return () => {
    window.removeEventListener("theme-change", callback);
    window.removeEventListener("storage", callback);
  };
}

// Update and save the selected theme
function setTheme(newTheme: Theme) {
  // Update the fallback theme
  fallbackTheme = newTheme;

  try {
    // Save theme for future page visits
    localStorage.setItem("theme", newTheme);
  } catch {
    // Theme switching still works without localStorage
  }

  // Notify React that the theme has changed
  window.dispatchEvent(new Event("theme-change"));
}

// Theme Provider component
export default function ThemeProvider({ children }: { children: ReactNode }) {
  // Get the current theme and listen for changes
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Apply the selected theme to the HTML element
  useEffect(() => {
    // Detect the operating system's theme preference
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

    function applyTheme() {
      const currentTheme = getSnapshot();

      // Check the selected theme
      const isDarkTheme = currentTheme === "dark";
      const isSystemTheme = currentTheme === "system";

      // Check whether the operating system uses dark mode
      const isSystemDark = systemTheme.matches;

      // Decide whether dark mode should be enabled
      const shouldEnableDarkMode =
        isDarkTheme || (isSystemTheme && isSystemDark);

      // Add or remove the dark class from <html>
      document.documentElement.classList.toggle("dark", shouldEnableDarkMode);
    }

    // Apply the theme immediately
    applyTheme();

    // Listen for operating system theme changes
    systemTheme.addEventListener("change", applyTheme);

    // Remove the listener during cleanup
    return () => {
      systemTheme.removeEventListener("change", applyTheme);
    };
  }, [theme]);

  // Provide theme and setTheme to child components
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Custom hook to access the theme
export function useTheme() {
  const context = useContext(ThemeContext);

  // Ensure the component is inside ThemeProvider
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return context;
}
