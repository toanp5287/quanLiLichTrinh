import { Link } from "react-router-dom";
import PasswordInput from "../component/PasswordInput";

function Register() {
  return (
    <div className="auth-shell">
      <div className="auth-container">
        <div className="auth-brand">
          <span className="brand-mark" aria-hidden="true">DP</span>
          <span className="brand-name">Daily Planner</span>
        </div>

        <section className="auth-card">
          <div className="auth-header">
            <h1>Tạo tài khoản</h1>
            <p>Bắt đầu sắp xếp công việc và thời gian hiệu quả hơn</p>
          </div>

          <form className="auth-form">
            <div className="form-group">
              <label htmlFor="reg-name">Họ và tên</label>
              <input
                id="reg-name"
                type="text"
                placeholder="Nguyễn Văn A"
                autoComplete="name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="reg-email">Email</label>
              <input
                id="reg-email"
                type="email"
                placeholder="tenban@example.com"
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="reg-password">Mật khẩu</label>
              <PasswordInput
                id="reg-password"
                placeholder="Tối thiểu 8 ký tự"
                autoComplete="new-password"
              />
            </div>

            <div className="form-group">
              <label htmlFor="reg-confirm">Xác nhận mật khẩu</label>
              <PasswordInput
                id="reg-confirm"
                placeholder="Nhập lại mật khẩu"
                autoComplete="new-password"
              />
            </div>

            <label className="auth-checkbox">
              <input type="checkbox" />
              <span className="custom-checkbox"></span>
              <span>Tôi đồng ý với điều khoản sử dụng và chính sách bảo mật</span>
            </label>

            <button type="submit" className="btn-primary">
              Đăng ký tài khoản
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
    </div>
  );
}

export default Register;
