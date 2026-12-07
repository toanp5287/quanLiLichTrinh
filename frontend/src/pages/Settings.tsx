function Setting() {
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
        <form className="panel">
          <div className="panel-header">
            <h2>Thông tin cá nhân</h2>
          </div>

          <div className="form-group">
            <label htmlFor="user-name">Họ và tên</label>
            <input
              id="user-name"
              type="text"
              defaultValue="Phạm Quang Vinh"
            />
          </div>

          <div className="form-group">
            <label htmlFor="user-email">Email</label>
            <input
              id="user-email"
              type="email"
              defaultValue="vinh@example.com"
            />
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

          <button type="submit" className="btn-primary">
            Lưu thay đổi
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

            {/* Tự động dời việc */}
            <label className="toggle-row">
              <div>
                <h4>Tự động dời việc chưa xong</h4>
                <p>
                  Chuyển các công việc chưa hoàn thành sang ngày hôm sau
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
