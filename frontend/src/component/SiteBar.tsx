
import { NavLink, useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "../context/ThemeContext";

interface UserInfo {
  id: string;
  email: string;
  fullName: string;
}

function SiteBar() {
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

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await axiosClient.post("/api/user/logout");
    } catch (error) {
      console.error("Lỗi đăng xuất:", error);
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
    <aside className="sidebar" aria-label="Điều hướng chính">
      <div className="brand" data-tooltip="Daily Planner">
        <span className="brand-mark" aria-hidden="true">{getLastInitial(user?.fullName)}</span>
        <div className="brand-text">
          <span className="brand-name">{user?.fullName || 'không có tên'}</span>
          <span className="brand-sub">Workspace</span>
        </div>
      </div>

      <nav className="nav-menu">
        <span className="nav-section-label">Lịch trình</span>

        {/* Lịch hôm nay */}
        <NavLink
          to="/"
          end
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
          data-tooltip="Hôm nay"
          aria-label="Hôm nay"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span className="nav-label">Hôm nay</span>
        </NavLink>

        {/* Lịch tuần */}
        <NavLink
          to="/week"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
          data-tooltip="Lịch tuần"
          aria-label="Lịch tuần"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <polyline points="12 7 12 12 15 15" />
          </svg>
          <span className="nav-label">Lịch tuần</span>
        </NavLink>

        {/* Danh mục */}
        <NavLink
          to="/categories"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
          data-tooltip="Danh mục"
          aria-label="Danh mục"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
            <line x1="7" y1="7" x2="7.01" y2="7" />
          </svg>
          <span className="nav-label">Danh mục</span>
        </NavLink>

        {/* Thống kê */}
        <NavLink
          to="/stats"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
          data-tooltip="Thống kê"
          aria-label="Thống kê"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <line x1="18" y1="20" x2="18" y2="10" />
            <line x1="12" y1="20" x2="12" y2="4" />
            <line x1="6" y1="20" x2="6" y2="14" />
          </svg>
          <span className="nav-label">Thống kê</span>
        </NavLink>
      </nav>

      {/* Cài đặt & Tài khoản */}
      <div className="sidebar-bottom">
        <div
          className="nav-item theme-nav-item"
          data-tooltip={theme === "dark" ? "Giao diện sáng" : "Giao diện tối"}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("button")) return;
            toggleTheme();
          }}
        >
          <ThemeToggle />
          <span className="nav-label">
            {theme === "dark" ? "Giao diện tối" : "Giao diện sáng"}
          </span>
        </div>

        <NavLink
          to="/settings"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
          data-tooltip="Cài đặt"
          aria-label="Cài đặt"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
          <span className="nav-label">Cài đặt</span>
        </NavLink>

        {isLoggedIn ? (
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="nav-item"
            data-tooltip="Đăng xuất"
            aria-label="Đăng xuất"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span className="nav-label">{isLoggingOut ? "Đang đăng xuất..." : "Đăng xuất"}</span>
          </button>
        ) : (
          <NavLink
            to="/login"
            className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
            data-tooltip="Đăng nhập"
            aria-label="Đăng nhập"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
              <polyline points="10 17 15 12 10 7" />
              <line x1="15" y1="12" x2="3" y2="12" />
            </svg>
            <span className="nav-label">Đăng nhập</span>
          </NavLink>
        )}
      </div>
    </aside>
  );
}

export default SiteBar;
