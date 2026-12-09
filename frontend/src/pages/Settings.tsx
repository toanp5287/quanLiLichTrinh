import React, { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useTranslation } from "react-i18next";
import axiosClient from "../api/axiosClient";
import {
  SUPPORTED_LANGUAGES,
  changeAppLanguage,
  normalizeLanguage,
  type SupportedLanguage,
} from "../i18n";
import LanguageSwitcher from "../component/LanguageSwitcher";

interface UserInfo {
  id: string;
  email: string;
  fullName: string;
  language?: string;
}

interface ProfileFieldErrors {
  fullName?: string;
  email?: string;
}

interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string[] | undefined>;
}

function Setting() {
  const { t, i18n } = useTranslation();
  const queryClient = useQueryClient();
  const isLoggedIn = Boolean(localStorage.getItem("accessToken"));

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ProfileFieldErrors>({});
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Language state
  const currentLang: SupportedLanguage = normalizeLanguage(
    i18n.resolvedLanguage || i18n.language
  );
  const [languageMsg, setLanguageMsg] = useState("");
  const [languageError, setLanguageError] = useState("");

  // Telegram reminder state
  const [telegramLinkUrl, setTelegramLinkUrl] = useState<string | null>(null);
  const [telegramError, setTelegramError] = useState("");
  const [telegramMessage, setTelegramMessage] = useState("");

  const { data: user, isLoading: isLoadingUser } = useQuery<UserInfo>({
    queryKey: ["me"],
    queryFn: async () => (await axiosClient.get("/api/user/me")).data.data,
    enabled: isLoggedIn,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  const {
    data: telegramStatus,
    isLoading: isLoadingTelegram,
    isFetching: isFetchingTelegram,
    refetch: refetchTelegramStatus,
  } = useQuery<{ connected: boolean }>({
    queryKey: ["telegram-status"],
    queryFn: async () => (await axiosClient.get("/api/telegram/status")).data.data,
    enabled: isLoggedIn,
    refetchOnWindowFocus: true,
    refetchInterval: telegramLinkUrl ? 3000 : false,
    retry: false,
  });

  const telegramConnected = Boolean(telegramStatus?.connected);

  useEffect(() => {
    if (telegramConnected && telegramLinkUrl) {
      setTelegramLinkUrl(null);
      setTelegramError("");
      setTelegramMessage(t("settings.telegramConnectSuccess"));
    }
  }, [telegramConnected, telegramLinkUrl, t]);

  const updateLanguageMutation = useMutation({
    mutationFn: async (language: SupportedLanguage) => {
      const res = await axiosClient.patch("/api/users/language", { language });
      return res.data;
    },
    onSuccess: (_, language) => {
      setLanguageError("");
      setLanguageMsg(t("settings.languageSaved"));
      if (user) {
        queryClient.setQueryData<UserInfo>(["me"], { ...user, language });
      }
      queryClient.invalidateQueries({ queryKey: ["me"] });
    },
    onError: () => {
      setLanguageMsg("");
      setLanguageError(t("settings.languageError"));
    },
  });

  const handleLanguageChange = async (nextLang: string) => {
    setLanguageError("");
    setLanguageMsg("");
    const normalized = await changeAppLanguage(nextLang);
    if (isLoggedIn) {
      updateLanguageMutation.mutate(normalized);
    }
  };

  const linkTelegramMutation = useMutation({
    mutationFn: async (): Promise<string> => {
      const res = await axiosClient.post<{ url?: string; data?: { url?: string } }>(
        "/api/telegram/link-url"
      );
      const url = res?.data?.url ?? res?.data?.data?.url;

      if (
        typeof url !== "string" ||
        !url.startsWith("https://t.me/") ||
        !url.includes("?start=")
      ) {
        throw new Error(t("settings.telegramInvalidUrl"));
      }

      return url;
    },
    onSuccess: (url) => {
      setTelegramError("");
      setTelegramMessage(t("settings.telegramOpenHint"));
      setTelegramLinkUrl(url);
      window.open(url, "_blank", "noopener,noreferrer");
    },
    onError: (err) => {
      setTelegramMessage("");
      setTelegramLinkUrl(null);
      if (axios.isAxiosError<ApiErrorResponse>(err)) {
        setTelegramError(err.response?.data?.message || t("settings.telegramCreateError"));
      } else if (err instanceof Error) {
        setTelegramError(err.message);
      } else {
        setTelegramError(t("common.serverError"));
      }
    },
  });

  const unlinkTelegramMutation = useMutation({
    mutationFn: async () => (await axiosClient.delete("/api/telegram/unlink")).data,
    onSuccess: () => {
      setTelegramError("");
      setTelegramLinkUrl(null);
      setTelegramMessage(t("settings.telegramUnlinkSuccess"));
      queryClient.setQueryData(["telegram-status"], { connected: false });
      queryClient.invalidateQueries({ queryKey: ["telegram-status"] });
    },
    onError: (err) => {
      setTelegramMessage("");
      if (axios.isAxiosError<ApiErrorResponse>(err)) {
        setTelegramError(err.response?.data?.message || t("settings.telegramUnlinkError"));
      } else {
        setTelegramError(t("common.serverError"));
      }
    },
  });

  const isTelegramBusy = linkTelegramMutation.isPending || unlinkTelegramMutation.isPending;

  const handleTelegramToggle = (checked: boolean) => {
    if (isTelegramBusy) return;
    if (checked) {
      linkTelegramMutation.mutate();
    } else {
      unlinkTelegramMutation.mutate();
    }
  };

  useEffect(() => {
    if (user) {
      setFullName(user.fullName ?? "");
      setEmail(user.email ?? "");
    }
  }, [user]);

  const clearFieldError = (field: keyof ProfileFieldErrors) => {
    setFieldErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const updateProfileMutation = useMutation({
    mutationFn: async (payload: { fullName: string; email: string }) => {
      const res = await axiosClient.put("/api/user/me", payload);
      return res.data;
    },
    onSuccess: (res, variables) => {
      setErrorMsg("");
      setFieldErrors({});
      setSuccessMsg(t("settings.profileSuccess"));

      const updatedUser: UserInfo | undefined = res?.data
        ? {
            id: res.data.id ?? user?.id ?? "",
            fullName: res.data.fullName ?? variables.fullName,
            email: res.data.email ?? variables.email,
            language: res.data.language ?? user?.language,
          }
        : user
          ? { ...user, ...variables }
          : undefined;

      if (updatedUser) {
        queryClient.setQueryData(["me"], updatedUser);
      }
      queryClient.invalidateQueries({ queryKey: ["me"] });
    },
    onError: (err) => {
      setSuccessMsg("");
      if (axios.isAxiosError<ApiErrorResponse>(err)) {
        const data = err.response?.data;
        const rawErrors = data?.errors;
        if (rawErrors) {
          const parsed: ProfileFieldErrors = {
            fullName: rawErrors.fullName?.[0],
            email: rawErrors.email?.[0],
          };
          setFieldErrors(parsed);
          setErrorMsg(
            data?.message ||
              parsed.fullName ||
              parsed.email ||
              t("settings.profileErrorCheck")
          );
        } else {
          setErrorMsg(data?.message || t("settings.profileErrorFailed"));
        }
      } else {
        setErrorMsg(t("common.serverError"));
      }
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (updateProfileMutation.isPending) return;

    setErrorMsg("");
    setSuccessMsg("");

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const errors: ProfileFieldErrors = {};

    if (!trimmedName) {
      errors.fullName = t("settings.profileErrorName");
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = t("settings.profileErrorEmail");
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setErrorMsg(errors.fullName || errors.email || t("settings.profileErrorCheck"));
      return;
    }

    setFieldErrors({});
    updateProfileMutation.mutate({
      fullName: trimmedName,
      email: trimmedEmail,
    });
  };

  const isDirty =
    Boolean(user) &&
    (fullName.trim() !== (user?.fullName ?? "") || email.trim() !== (user?.email ?? ""));

  return (
    <div className="page-view page-settings">
      <header className="topbar">
        <div className="page-title">
          <h1>{t("settings.title")}</h1>
          <p>{t("settings.subtitle")}</p>
        </div>
        <div className="topbar-actions">
          <LanguageSwitcher />
        </div>
      </header>

      <div className="settings-grid">
        <form className="panel" onSubmit={handleSubmit} noValidate>
          <div className="panel-header">
            <h2>{t("settings.profileTitle")}</h2>
          </div>

          {errorMsg && (
            <div className="auth-error" role="alert">
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div
              role="status"
              style={{
                marginBottom: 16,
                padding: "10px 12px",
                borderRadius: "var(--radius-md)",
                backgroundColor: "var(--success-soft)",
                border: "1px solid rgba(16, 185, 129, 0.32)",
                color: "var(--success-text)",
                fontSize: 13,
                lineHeight: 1.4,
              }}
            >
              {successMsg}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="user-name">{t("settings.fullNameLabel")}</label>
            <input
              id="user-name"
              type="text"
              value={fullName}
              disabled={isLoadingUser || updateProfileMutation.isPending}
              onChange={(e) => {
                setFullName(e.target.value);
                clearFieldError("fullName");
                if (successMsg) setSuccessMsg("");
              }}
              className={fieldErrors.fullName ? "input-error" : undefined}
              placeholder={isLoadingUser ? t("common.loading") : t("settings.fullNamePlaceholder")}
            />
            {fieldErrors.fullName && (
              <span className="field-error">{fieldErrors.fullName}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="user-email">{t("settings.emailLabel")}</label>
            <input
              id="user-email"
              type="email"
              value={email}
              disabled={isLoadingUser || updateProfileMutation.isPending}
              onChange={(e) => {
                setEmail(e.target.value);
                clearFieldError("email");
                if (successMsg) setSuccessMsg("");
              }}
              className={fieldErrors.email ? "input-error" : undefined}
              placeholder={isLoadingUser ? t("common.loading") : t("auth.emailPlaceholder")}
            />
            {fieldErrors.email && (
              <span className="field-error">{fieldErrors.email}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="user-tz">{t("settings.timezoneLabel")}</label>
            <select id="user-tz" defaultValue="hanoi">
              <option value="hanoi">{t("settings.tzHanoi")}</option>
              <option value="utc">{t("settings.tzUtc")}</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="user-language">{t("settings.languageLabel")}</label>
            <select
              id="user-language"
              value={currentLang}
              disabled={updateLanguageMutation.isPending}
              onChange={(e) => void handleLanguageChange(e.target.value)}
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
            <p
              style={{
                marginTop: 6,
                fontSize: 12,
                color: "var(--text-muted)",
              }}
            >
              {t("settings.languageHint")}
            </p>
            {languageError && (
              <p className="telegram-feedback is-error" role="alert" style={{ marginTop: 6 }}>
                {languageError}
              </p>
            )}
            {languageMsg && !languageError && (
              <p className="telegram-feedback is-success" role="status" style={{ marginTop: 6 }}>
                {languageMsg}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="btn-primary"
            disabled={isLoadingUser || updateProfileMutation.isPending || !isDirty}
            style={{
              opacity: isLoadingUser || updateProfileMutation.isPending || !isDirty ? 0.6 : 1,
              cursor:
                isLoadingUser || updateProfileMutation.isPending || !isDirty
                  ? "not-allowed"
                  : "pointer",
            }}
          >
            {updateProfileMutation.isPending ? t("common.saving") : t("common.saveChanges")}
          </button>
        </form>

        <section className="panel">
          <div className="panel-header">
            <h2>{t("settings.schedulePrefsTitle")}</h2>
          </div>

          <div className="toggle-list">
            <div className="toggle-row-card">
              <label className="toggle-row toggle-row-plain">
                <div>
                  <h4>{t("settings.telegramTitle")}</h4>
                  <p>{t("settings.telegramDesc")}</p>
                </div>

                <input
                  type="checkbox"
                  checked={telegramConnected}
                  disabled={isLoadingTelegram || isTelegramBusy}
                  onChange={(e) => handleTelegramToggle(e.target.checked)}
                />
                <span className="switch"></span>
              </label>

              <div className="telegram-connect-bar">
                <div className="telegram-status-info">
                  <span
                    className={`telegram-status-dot${telegramConnected ? " is-connected" : ""}`}
                  />
                  <span className="telegram-status-text">
                    {isLoadingTelegram
                      ? t("settings.telegramChecking")
                      : telegramConnected
                        ? t("settings.telegramConnected")
                        : telegramLinkUrl
                          ? t("settings.telegramWaiting")
                          : t("settings.telegramDisconnected")}
                  </span>
                </div>

                <div className="telegram-actions">
                  {telegramConnected ? (
                    <button
                      type="button"
                      className="btn-outline btn-sm btn-danger-outline"
                      disabled={isTelegramBusy}
                      onClick={() => unlinkTelegramMutation.mutate()}
                    >
                      {unlinkTelegramMutation.isPending
                        ? t("settings.telegramUnlinking")
                        : t("settings.telegramUnlinkBtn")}
                    </button>
                  ) : telegramLinkUrl ? (
                    <>
                      <a
                        href={telegramLinkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline btn-sm"
                      >
                        {t("settings.telegramOpenBtn")}
                      </a>
                      <button
                        type="button"
                        className="btn-outline btn-sm"
                        disabled={isFetchingTelegram}
                        onClick={() => refetchTelegramStatus()}
                      >
                        {isFetchingTelegram
                          ? t("settings.telegramCheckingShort")
                          : t("settings.telegramRecheckBtn")}
                      </button>
                      <button
                        type="button"
                        className="btn-outline btn-sm"
                        disabled={isTelegramBusy}
                        onClick={() => linkTelegramMutation.mutate()}
                      >
                        {t("settings.telegramNewLinkBtn")}
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      className="btn-outline btn-sm"
                      disabled={isLoadingTelegram || isTelegramBusy}
                      onClick={() => linkTelegramMutation.mutate()}
                    >
                      {linkTelegramMutation.isPending
                        ? t("settings.telegramCreatingLink")
                        : t("settings.telegramConnectBtn")}
                    </button>
                  )}
                </div>
              </div>

              {telegramError && (
                <p className="telegram-feedback is-error" role="alert">
                  {telegramError}
                </p>
              )}
              {telegramMessage && !telegramError && (
                <p className="telegram-feedback is-success" role="status">
                  {telegramMessage}
                </p>
              )}
            </div>

            <label className="toggle-row">
              <div>
                <h4>{t("settings.format24hTitle")}</h4>
                <p>{t("settings.format24hDesc")}</p>
              </div>

              <input type="checkbox" defaultChecked />
              <span className="switch"></span>
            </label>

            <label className="toggle-row">
              <div>
                <h4>{t("settings.focusModeTitle")}</h4>
                <p>{t("settings.focusModeDesc")}</p>
              </div>

              <input type="checkbox" />
              <span className="switch"></span>
            </label>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Setting;
