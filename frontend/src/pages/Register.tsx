import { Link, useNavigate } from "react-router-dom";
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import axiosClient from "../api/axiosClient";
import PasswordInput from "../component/PasswordInput";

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
      errors.fullName = "Vui lòng nhập họ và tên";
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Email không hợp lệ";
    }

    if (password.length < 6) {
      errors.password = "Mật khẩu tối thiểu 6 ký tự";
    }

    if (!confirmPassword) {
      errors.confirmPassword = "Vui lòng nhập lại mật khẩu";
    } else if (password !== confirmPassword) {
      errors.confirmPassword = "Mật khẩu xác nhận không khớp";
    }

    if (!agreed) {
      errors.agreed = "Vui lòng đồng ý với điều khoản sử dụng";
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
      setError(firstError || "Vui lòng kiểm tra lại thông tin đăng ký");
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
          setError(data?.message || firstFieldError || "Vui lòng kiểm tra lại thông tin đăng ký");
        } else {
          setError(data?.message || "Đăng ký thất bại");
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
      <div className={`auth-container ${registerSuccess ? "is-exiting" : ""}`}>
        <div className="auth-brand">
          <span className="brand-mark" aria-hidden="true">DP</span>
          <span className="brand-name">Daily Planner</span>
        </div>

        <section className="auth-card">
          <div className="auth-header">
            <h1>Tạo tài khoản</h1>
            <p>Bắt đầu sắp xếp công việc và thời gian hiệu quả hơn</p>
          </div>

          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="reg-name">Họ và tên</label>
              <input
                id="reg-name"
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  clearFieldError("fullName");
                }}
                className={fieldErrors.fullName ? "input-error" : undefined}
                placeholder="Nguyễn Văn A"
                autoComplete="name"
              />
              {fieldErrors.fullName && <span className="field-error">{fieldErrors.fullName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="reg-email">Email</label>
              <input
                id="reg-email"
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
              <label htmlFor="reg-password">Mật khẩu</label>
              <PasswordInput
                id="reg-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  clearFieldError("password");
                }}
                className={fieldErrors.password ? "input-error" : undefined}
                placeholder="Tối thiểu 6 ký tự"
                autoComplete="new-password"
              />
              {fieldErrors.password && <span className="field-error">{fieldErrors.password}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="reg-confirm">Xác nhận mật khẩu</label>
              <PasswordInput
                id="reg-confirm"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  clearFieldError("confirmPassword");
                }}
                className={fieldErrors.confirmPassword ? "input-error" : undefined}
                placeholder="Nhập lại mật khẩu"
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
              <span>Tôi đồng ý với điều khoản sử dụng và chính sách bảo mật</span>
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
                ? "Đang đăng ký..."
                : registerSuccess
                  ? "Đăng ký thành công!"
                  : "Đăng ký tài khoản"}
            </button>
          </form>

          <div className="auth-footer">
            <span>Đã có tài khoản?</span>
            <Link to="/login" className="auth-link">
              Đăng nhập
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

      {registerSuccess && (
        <div className="auth-success-overlay" role="status" aria-live="polite">
          <div className="auth-success-modal">
            <div className="auth-success-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2>Đăng ký thành công</h2>
            <p>Đang chuyển đến trang đăng nhập...</p>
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
