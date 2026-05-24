"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme();

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "切换到白天模式" : "切换到夜间模式"}
    >
      {mounted ? (
        theme === "dark" ? (
          <>
            <Sun size={18} aria-hidden />
            <span>白天模式</span>
          </>
        ) : (
          <>
            <Moon size={18} aria-hidden />
            <span>夜间模式</span>
          </>
        )
      ) : (
        <span className="theme-toggle-placeholder">模式</span>
      )}
    </button>
  );
}
