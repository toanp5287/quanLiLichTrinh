import { Link, useNavigate } from "react-router-dom";
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";
import axiosClient from "../api/axiosClient";
import PasswordInput from "../component/PasswordInput";
import LanguageSwitcher from "../component/LanguageSwitcher";

interface RegisterFieldErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  agreed?: string;
}

interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string[] | undefined>;
}

function Register() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<RegisterFieldErrors>({});
  const [loading, setLoading] = useState(false);
  const [registerSuccess, setRegisterSuccess] = useState(false);
  const redirectTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        window.clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const clearFieldError = (field: keyof RegisterFieldErrors) => {
    setFieldErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const validateForm = (): RegisterFieldErrors => {
    const errors: RegisterFieldErrors = {};

    if (!fullName.trim()) {
      errors.fullName = t("auth.register.errorFullName");
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = t("auth.register.errorEmail");
    }

    if (password.length < 6) {
      errors.password = t("auth.register.errorPasswordMin");
    }

    if (!confirmPassword) {
      errors.confirmPassword = t("auth.register.errorConfirmRequired");
    } else if (password !== confirmPassword) {
      errors.confirmPassword = t("auth.register.errorConfirmMismatch");
    }

    if (!agreed) {
      errors.agreed = t("auth.register.errorAgree");
    }

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading || registerSuccess) return;

    setError("");
    const clientErrors = validateForm();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      const firstError =
        clientErrors.fullName ||
        clientErrors.email ||
        clientErrors.password ||
        clientErrors.confirmPassword ||
        clientErrors.agreed;
      setError(firstError || t("auth.register.errorCheckInfo"));
      return;
    }

    setFieldErrors({});
    setLoading(true);

    try {
      await axiosClient.post("/api/user/singUp", {
        fullName: fullName.trim(),
        email: email.trim(),
        password,
      });

      setRegisterSuccess(true);
      redirectTimerRef.current = window.setTimeout(() => {
        navigate("/login", { replace: true });
      }, 900);
    } catch (err) {
      if (axios.isAxiosError<ApiErrorResponse>(err)) {
        const data = err.response?.data;
        const rawFieldErrors = data?.errors;

        if (rawFieldErrors) {
          const parsedFieldErrors: RegisterFieldErrors = {
            fullName: rawFieldErrors.fullName?.[0],
            email: rawFieldErrors.email?.[0],
            password: rawFieldErrors.password?.[0],
          };
          setFieldErrors(parsedFieldErrors);

          const firstFieldError =
            parsedFieldErrors.fullName ||
            parsedFieldErrors.email ||
            parsedFieldErrors.password;
          setError(data?.message || firstFieldError || t("auth.register.errorCheckInfo"));
        } else {
          setError(data?.message || t("auth.register.errorFailed"));
        }
      } else {
        setError(t("common.serverError"));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-lang-anchor">
        <LanguageSwitcher variant="floating" />
      </div>
      <div className={`auth-container ${registerSuccess ? "is-exiting" : ""}`}>
        <div className="auth-brand">
          <span className="brand-mark" aria-hidden="true">DP</span>
          <span className="brand-name">{t("common.appName")}</span>
        </div>

        <section className="auth-card">
          <div className="auth-header">
            <h1>{t("auth.register.title")}</h1>
            <p>{t("auth.register.subtitle")}</p>
          </div>

          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="reg-name">{t("auth.fullName")}</label>
              <input
                id="reg-name"
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  clearFieldError("fullName");
                }}
                className={fieldErrors.fullName ? "input-error" : undefined}
                placeholder={t("auth.fullNamePlaceholder")}
                autoComplete="name"
              />
              {fieldErrors.fullName && <span className="field-error">{fieldErrors.fullName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="reg-email">{t("auth.email")}</label>
              <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearFieldError("email");
                }}
                className={fieldErrors.email ? "input-error" : undefined}
                placeholder={t("auth.emailPlaceholder")}
                autoComplete="email"
              />
              {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="reg-password">{t("auth.password")}</label>
              <PasswordInput
                id="reg-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  clearFieldError("password");
                }}
                className={fieldErrors.password ? "input-error" : undefined}
                placeholder={t("auth.passwordMinPlaceholder")}
                autoComplete="new-password"
              />
              {fieldErrors.password && <span className="field-error">{fieldErrors.password}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="reg-confirm">{t("auth.confirmPassword")}</label>
              <PasswordInput
                id="reg-confirm"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  clearFieldError("confirmPassword");
                }}
                className={fieldErrors.confirmPassword ? "input-error" : undefined}
                placeholder={t("auth.confirmPasswordPlaceholder")}
                autoComplete="new-password"
              />
              {fieldErrors.confirmPassword && (
                <span className="field-error">{fieldErrors.confirmPassword}</span>
              )}
            </div>

            <label className="auth-checkbox">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => {
                  setAgreed(e.target.checked);
                  clearFieldError("agreed");
                }}
              />
              <span className="custom-checkbox"></span>
              <span>{t("auth.register.agreeTerms")}</span>
            </label>
            {fieldErrors.agreed && (
              <span className="field-error" style={{ marginTop: -12, marginBottom: 14 }}>
                {fieldErrors.agreed}
              </span>
            )}

            <button
              type="submit"
              className="btn-primary"
              disabled={loading || registerSuccess}
              style={{ cursor: loading || registerSuccess ? "not-allowed" : "pointer" }}
            >
              {loading
                ? t("auth.register.submitting")
                : registerSuccess
                  ? t("auth.register.successBtn")
                  : t("auth.register.submit")}
            </button>
          </form>

          <div className="auth-footer">
            <span>{t("auth.register.hasAccount")}</span>
            <Link to="/login" className="auth-link">
              {t("auth.register.loginNow")}
            </Link>
          </div>
        </section>

        <Link to="/" className="auth-back">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <span>{t("auth.backToDashboard")}</span>
        </Link>
      </div>

      {registerSuccess && (
        <div className="auth-success-overlay" role="status" aria-live="polite">
          <div className="auth-success-modal">
            <div className="auth-success-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2>{t("auth.register.successTitle")}</h2>
            <p>{t("auth.register.successRedirect")}</p>
            <div className="auth-success-bar">
              <span className="auth-success-bar-fill" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Register;
