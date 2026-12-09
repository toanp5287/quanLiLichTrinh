import "@theme-toggles/react/styles/around.css";
import { Around } from "@theme-toggles/react";
import { useTranslation } from "react-i18next";
import { useTheme } from "../context/ThemeContext";

interface ThemeToggleProps {
  className?: string;
}

function ThemeToggle({ className }: ThemeToggleProps) {
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const label = isDark ? t("nav.switchToLight") : t("nav.switchToDark");

  return (
    <Around
      duration={500}
      toggled={isDark}
      onClick={toggleTheme}
      className={className ? `theme-toggle-btn ${className}` : "theme-toggle-btn"}
      style={{ fontSize: "20px", color: "var(--text-main)" }}
      title={label}
      aria-label={label}
    />
  );
}

export default ThemeToggle;
