import { Link, useNavigate } from "react-router-dom";
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import axiosClient from "../api/axiosClient";
import PasswordInput from "../component/PasswordInput";

interface LoginFieldErrors {
  email?: string;
  password?: string;
  confirmPassword?: string;
}

interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string[] | undefined>;
}

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<LoginFieldErrors>({});
  const [loading, setLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const redirectTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        window.clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const clearFieldError = (field: keyof LoginFieldErrors) => {
    setFieldErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading || loginSuccess) return;
    setError("");
    setFieldErrors({});
    setLoading(true);
    try {
      const res = await axiosClient.post("/api/user/singIn", { email, password, confirmPassword });

      localStorage.setItem("accessToken", res.data.data);
      setLoginSuccess(true);
      redirectTimerRef.current = window.setTimeout(() => {
        navigate("/", { replace: true });
      }, 900);
    } catch (err) {
      if (axios.isAxiosError<ApiErrorResponse>(err)) {
        const data = err.response?.data;
        const rawFieldErrors = data?.errors;

        if (rawFieldErrors) {
          const parsedFieldErrors: LoginFieldErrors = {
            email: rawFieldErrors.email?.[0],
            password: rawFieldErrors.password?.[0],
            confirmPassword: rawFieldErrors.confirmPassword?.[0],
          };
          setFieldErrors(parsedFieldErrors);

          const firstFieldError =
            parsedFieldErrors.email ||
            parsedFieldErrors.password ||
            parsedFieldErrors.confirmPassword;
          setError(data?.message || firstFieldError || "Vui lòng kiểm tra lại thông tin đăng nhập");
        } else {
          setError(data?.message || "Đăng nhập thất bại");
        }
      } else {
        setError("Không thể kết nối đến server");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className={`auth-container ${loginSuccess ? "is-exiting" : ""}`}>
        <div className="auth-brand">
          <span className="brand-mark" aria-hidden="true">DP</span>
          <span className="brand-name">Daily Planner</span>
        </div>

        <section className="auth-card">
          <div className="auth-header">
            <h1>Đăng nhập</h1>
            <p>Đăng nhập để tiếp tục quản lý lịch trình của bạn</p>
          </div>

          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="login-email">Email</label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearFieldError("email");
                }}
                className={fieldErrors.email ? "input-error" : undefined}
                placeholder="tenban@example.com"
                autoComplete="email"
              />
              {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
            </div>

            <div className="form-group">
              <div className="auth-label-row">
                <label htmlFor="login-password">Mật khẩu</label>
                <a href="#forgot-password" className="auth-link-muted">
                  Quên mật khẩu?
                </a>
              </div>
              <PasswordInput
                id="login-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  clearFieldError("password");
                }}
                className={fieldErrors.password ? "input-error" : undefined}
                placeholder="Nhập mật khẩu"
                autoComplete="current-password"
              />
              {fieldErrors.password && <span className="field-error">{fieldErrors.password}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="login-confirm-password">Xác nhận mật khẩu</label>
              <PasswordInput
                id="login-confirm-password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  clearFieldError("confirmPassword");
                }}
                className={fieldErrors.confirmPassword ? "input-error" : undefined}
                placeholder="Nhập lại mật khẩu"
                autoComplete="current-password"
              />
              {fieldErrors.confirmPassword && (
                <span className="field-error">{fieldErrors.confirmPassword}</span>
              )}
            </div>

            <label className="auth-checkbox">
              <input type="checkbox" />
              <span className="custom-checkbox"></span>
              <span>Ghi nhớ đăng nhập</span>
            </label>

            <button
              type="submit"
              className="btn-primary"
              disabled={loading || loginSuccess}
              style={{ padding: 10, cursor: loading || loginSuccess ? "not-allowed" : "pointer" }}
            >
              {loading ? "Đang đăng nhập..." : loginSuccess ? "Đăng nhập thành công!" : "Đăng nhập"}
            </button>
          </form>

          <div className="auth-footer">
            <span>Chưa có tài khoản?</span>
            <Link to="/register" className="auth-link">
              Đăng ký ngay
            </Link>
          </div>
        </section>

        <Link to="/" className="auth-back">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <span>Quay lại bảng điều khiển</span>
        </Link>
      </div>

      {loginSuccess && (
        <div className="auth-success-overlay" role="status" aria-live="polite">
          <div className="auth-success-modal">
            <div className="auth-success-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2>Đăng nhập thành công</h2>
            <p>Đang chuyển đến bảng điều khiển...</p>
            <div className="auth-success-bar">
              <span className="auth-success-bar-fill" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Login;
