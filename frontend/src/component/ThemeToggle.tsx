import "@theme-toggles/react/styles/around.css";
import { Around } from "@theme-toggles/react";
import { useTheme } from "../context/ThemeContext";

interface ThemeToggleProps {
  className?: string;
}

function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const label = isDark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối";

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
