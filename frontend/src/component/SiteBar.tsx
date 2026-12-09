import { NavLink, useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTheme } from "../context/ThemeContext";
import { changeAppLanguage, normalizeLanguage } from "../i18n";

interface UserInfo {
  id: string;
  email: string;
  fullName: string;
  language?: string;
}

function SiteBar() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { theme, toggleTheme } = useTheme();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const isLoggedIn = Boolean(localStorage.getItem("accessToken"));

  const { data: user } = useQuery<UserInfo>({
    queryKey: ["me"],
    queryFn: async () => (await axiosClient.get("/api/user/me")).data.data,
    enabled: isLoggedIn,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  useEffect(() => {
    if (user?.language) {
      const targetLang = normalizeLanguage(user.language);
      const currentLang = normalizeLanguage(i18n.resolvedLanguage || i18n.language);
      if (targetLang !== currentLang) {
        void changeAppLanguage(targetLang);
      }
    }
  }, [user?.language, i18n.language, i18n.resolvedLanguage]);

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await axiosClient.post("/api/user/logout");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      localStorage.removeItem("accessToken");
      queryClient.clear();
      setIsLoggingOut(false);
      navigate("/login", { replace: true });
    }
  };

  const getLastInitial = (fullName?: string) => {
    if (!fullName?.trim()) return "DP";
    const words = fullName.trim().split(/\s+/);
    const lastWord = words[words.length - 1];
    return lastWord.charAt(0).toUpperCase();
  };

  return (
    <aside className="sidebar" aria-label={t("nav.mainNavigation")}>
      <div className="brand" data-tooltip={t("common.appName")}>
        <span className="brand-mark" aria-hidden="true">{getLastInitial(user?.fullName)}</span>
        <div className="brand-text">
          <span className="brand-name">{user?.fullName || t("common.unnamed")}</span>
          <span className="brand-sub">{t("common.workspace")}</span>
        </div>
      </div>

      <nav className="nav-menu">
        <span className="nav-section-label">{t("nav.sectionSchedule")}</span>

        <NavLink
          to="/"
          end
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
          data-tooltip={t("nav.today")}
          aria-label={t("nav.today")}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span className="nav-label">{t("nav.today")}</span>
        </NavLink>

        <NavLink
          to="/week"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
          data-tooltip={t("nav.week")}
          aria-label={t("nav.week")}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <polyline points="12 7 12 12 15 15" />
          </svg>
          <span className="nav-label">{t("nav.week")}</span>
        </NavLink>

        <NavLink
          to="/categories"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
          data-tooltip={t("nav.categories")}
          aria-label={t("nav.categories")}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
            <line x1="7" y1="7" x2="7.01" y2="7" />
          </svg>
          <span className="nav-label">{t("nav.categories")}</span>
        </NavLink>

        <NavLink
          to="/stats"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
          data-tooltip={t("nav.stats")}
          aria-label={t("nav.stats")}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <line x1="18" y1="20" x2="18" y2="10" />
            <line x1="12" y1="20" x2="12" y2="4" />
            <line x1="6" y1="20" x2="6" y2="14" />
          </svg>
          <span className="nav-label">{t("nav.stats")}</span>
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <LanguageSwitcher />

        <div
          className="nav-item theme-nav-item"
          data-tooltip={theme === "dark" ? t("nav.lightTheme") : t("nav.darkTheme")}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("button")) return;
            toggleTheme();
          }}
        >
          <ThemeToggle />
          <span className="nav-label">
            {theme === "dark" ? t("nav.darkTheme") : t("nav.lightTheme")}
          </span>
        </div>

        <NavLink
          to="/settings"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
          data-tooltip={t("nav.settings")}
          aria-label={t("nav.settings")}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
          <span className="nav-label">{t("nav.settings")}</span>
        </NavLink>

        {isLoggedIn ? (
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="nav-item"
            data-tooltip={t("nav.logout")}
            aria-label={t("nav.logout")}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span className="nav-label">
              {isLoggingOut ? t("nav.loggingOut") : t("nav.logout")}
            </span>
          </button>
        ) : (
          <NavLink
            to="/login"
            className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
            data-tooltip={t("nav.login")}
            aria-label={t("nav.login")}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
              <polyline points="10 17 15 12 10 7" />
              <line x1="15" y1="12" x2="3" y2="12" />
            </svg>
            <span className="nav-label">{t("nav.login")}</span>
          </NavLink>
        )}
      </div>
    </aside>
  );
}

export default SiteBar;
