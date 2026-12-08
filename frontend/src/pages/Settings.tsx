import React, { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import axiosClient from "../api/axiosClient";

interface UserInfo {
  id: string;
  email: string;
  fullName: string;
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
  const queryClient = useQueryClient();
  const isLoggedIn = Boolean(localStorage.getItem("accessToken"));

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ProfileFieldErrors>({});
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const { data: user, isLoading: isLoadingUser } = useQuery<UserInfo>({
    queryKey: ["me"],
    queryFn: async () => (await axiosClient.get("/api/user/me")).data.data,
    enabled: isLoggedIn,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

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
      setSuccessMsg("Cập nhật thông tin tài khoản thành công");

      const updatedUser: UserInfo | undefined = res?.data
        ? {
          id: res.data.id ?? user?.id ?? "",
          fullName: res.data.fullName ?? variables.fullName,
          email: res.data.email ?? variables.email,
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
            "Vui lòng kiểm tra lại thông tin"
          );
        } else {
          setErrorMsg(data?.message || "Cập nhật thông tin thất bại");
        }
      } else {
        setErrorMsg("Không thể kết nối đến server");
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
      errors.fullName = "Vui lòng nhập họ và tên";
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = "Email không hợp lệ";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setErrorMsg(errors.fullName || errors.email || "Vui lòng kiểm tra lại thông tin");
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
      {/* Header */}
      <header className="topbar">
        <div className="page-title">
          <h1>Cài đặt hệ thống</h1>
          <p>Tùy chỉnh tài khoản và cách hiển thị lịch trình</p>
        </div>
      </header>

      {/* Settings Grid */}
      <div className="settings-grid">
        {/* Thông tin cá nhân */}
        <form className="panel" onSubmit={handleSubmit} noValidate>
          <div className="panel-header">
            <h2>Thông tin cá nhân</h2>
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
            <label htmlFor="user-name">Họ và tên</label>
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
              placeholder={isLoadingUser ? "Đang tải..." : "Nhập họ và tên"}
            />
            {fieldErrors.fullName && (
              <span className="field-error">{fieldErrors.fullName}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="user-email">Email</label>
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
              placeholder={isLoadingUser ? "Đang tải..." : "tenban@example.com"}
            />
            {fieldErrors.email && (
              <span className="field-error">{fieldErrors.email}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="user-tz">Múi giờ</label>
            <select id="user-tz" defaultValue="hanoi">
              <option value="hanoi">
                (GMT+07:00) Hà Nội, TP. Hồ Chí Minh
              </option>
              <option value="utc">
                (GMT+00:00) UTC
              </option>
            </select>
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
            {updateProfileMutation.isPending ? "Đang lưu..." : "Lưu thay đổi"}
          </button>
        </form>

        {/* Tùy chọn lịch trình */}
        <section className="panel">
          <div className="panel-header">
            <h2>Tùy chọn lịch trình</h2>
          </div>

          <div className="toggle-list">
            {/* Nhắc nhở */}
            <label className="toggle-row">
              <div>
                <h4>Nhắc nhở trước giờ bắt đầu</h4>
                <p>
                  Thông báo trước 15 phút khi đến khung giờ làm việc
                </p>
              </div>

              <input type="checkbox" defaultChecked />
              <span className="switch"></span>
            </label>

            {/* Định dạng 24 giờ */}
            <label className="toggle-row">
              <div>
                <h4>Định dạng 24 giờ</h4>
                <p>Hiển thị 14:00 thay vì 02:00 PM</p>
              </div>

              <input type="checkbox" defaultChecked />
              <span className="switch"></span>
            </label>

            {/* Chế độ tập trung */}
            <label className="toggle-row">
              <div>
                <h4>Chế độ tập trung</h4>
                <p>
                  Ẩn các công việc đã hoàn thành khỏi danh sách hôm nay
                </p>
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
