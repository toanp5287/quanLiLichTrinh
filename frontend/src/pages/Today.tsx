function Today() {
  console.log('vào todayh ');
  return (
    <div className="page-view page-today">
      <header className="topbar">
        <div className="page-title">
          <h1>Lịch trình hôm nay</h1>
          <p>Thứ Bảy, 28 Tháng 11, 2026</p>
        </div>

        <div className="topbar-actions">
          <div className="date-switcher">
            <button type="button" className="icon-btn" data-tooltip="Hôm qua" aria-label="Hôm qua">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button type="button" className="btn-outline">Hôm nay</button>
            <button type="button" className="icon-btn" data-tooltip="Ngày mai" aria-label="Ngày mai">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>

          <div className="filter-pills">
            <button type="button" className="pill active">Tất cả</button>
            <button type="button" className="pill">Chưa xong</button>
            <button type="button" className="pill">Ưu tiên cao</button>
          </div>
        </div>
      </header>

      <div className="workspace-grid">
        {/* Danh sách công việc */}
        <section className="panel">
          <div className="panel-header">
            <h2>Khung giờ trong ngày</h2>
            <span className="badge">4 công việc</span>
          </div>

          <div className="task-list">
            <label className="task-card priority-medium">
              <input type="checkbox" defaultChecked />
              <span className="custom-checkbox"></span>
              <div className="task-time">08:00 - 09:30</div>
              <div className="task-body">
                <h3>Thiết kế Schema PostgreSQL &amp; Prisma</h3>
                <div className="task-meta">
                  <span className="tag tag-blue">Công việc</span>
                  <span className="meta-dot">•</span>
                  <span className="priority-text">Trung bình</span>
                </div>
              </div>
              <div className="task-actions">
                <button type="button" className="icon-btn" data-tooltip="Sửa" aria-label="Sửa công việc">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                </button>
                <button type="button" className="icon-btn danger" data-tooltip="Xóa" aria-label="Xóa công việc">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </label>

            <label className="task-card priority-high">
              <input type="checkbox" />
              <span className="custom-checkbox"></span>
              <div className="task-time">10:00 - 11:30</div>
              <div className="task-body">
                <h3>Xây dựng API CRUD cho bảng Task</h3>
                <div className="task-meta">
                  <span className="tag tag-purple">Dự án</span>
                  <span className="meta-dot">•</span>
                  <span className="priority-text high">Ưu tiên cao</span>
                </div>
              </div>
              <div className="task-actions">
                <button type="button" className="icon-btn" data-tooltip="Sửa" aria-label="Sửa công việc">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                </button>
                <button type="button" className="icon-btn danger" data-tooltip="Xóa" aria-label="Xóa công việc">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </label>

            <label className="task-card priority-low">
              <input type="checkbox" />
              <span className="custom-checkbox"></span>
              <div className="task-time">14:00 - 15:00</div>
              <div className="task-body">
                <h3>Ôn từ vựng tiếng Anh &amp; luyện nghe</h3>
                <div className="task-meta">
                  <span className="tag tag-green">Học tập</span>
                  <span className="meta-dot">•</span>
                  <span className="priority-text">Thấp</span>
                </div>
              </div>
              <div className="task-actions">
                <button type="button" className="icon-btn" data-tooltip="Sửa" aria-label="Sửa công việc">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                </button>
                <button type="button" className="icon-btn danger" data-tooltip="Xóa" aria-label="Xóa công việc">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </label>

            <label className="task-card priority-medium">
              <input type="checkbox" />
              <span className="custom-checkbox"></span>
              <div className="task-time">17:30 - 18:30</div>
              <div className="task-body">
                <h3>Chạy bộ 5km công viên</h3>
                <div className="task-meta">
                  <span className="tag tag-amber">Cá nhân</span>
                  <span className="meta-dot">•</span>
                  <span className="priority-text">Trung bình</span>
                </div>
              </div>
              <div className="task-actions">
                <button type="button" className="icon-btn" data-tooltip="Sửa" aria-label="Sửa công việc">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                </button>
                <button type="button" className="icon-btn danger" data-tooltip="Xóa" aria-label="Xóa công việc">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </label>
          </div>
        </section>

        {/* Cột phải: Tiến độ và thêm lịch trình */}
        <aside className="side-column">
          <div className="panel">
            <div className="panel-header">
              <h2>Tiến độ hôm nay</h2>
              <span className="percent">25%</span>
            </div>

            <div className="progress-track">
              <div className="progress-fill" style={{ width: "25%" }}></div>
            </div>

            <div className="stats-mini-grid">
              <div className="stat-mini">
                <strong>1</strong>
                <span>Hoàn thành</span>
              </div>
              <div className="stat-mini">
                <strong>3</strong>
                <span>Còn lại</span>
              </div>
              <div className="stat-mini">
                <strong>5.5h</strong>
                <span>Tổng giờ</span>
              </div>
            </div>
          </div>

          <form className="panel" onSubmit={(e) => e.preventDefault()}>
            <div className="panel-header">
              <h2>Thêm lịch trình mới</h2>
            </div>

            <div className="form-group">
              <label htmlFor="task-title">Tên công việc</label>
              <input
                id="task-title"
                type="text"
                placeholder="VD: Hoàn thiện giao diện React..."
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="task-start">Bắt đầu</label>
                <input id="task-start" type="time" defaultValue="09:00" />
              </div>

              <div className="form-group">
                <label htmlFor="task-end">Kết thúc</label>
                <input id="task-end" type="time" defaultValue="10:30" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="task-cat">Danh mục</label>
                <select id="task-cat" defaultValue="Công việc">
                  <option value="Công việc">Công việc</option>
                  <option value="Dự án">Dự án</option>
                  <option value="Học tập">Học tập</option>
                  <option value="Cá nhân">Cá nhân</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="task-prio">Độ ưu tiên</label>
                <select id="task-prio" defaultValue="Trung bình">
                  <option value="Cao">Cao</option>
                  <option value="Trung bình">Trung bình</option>
                  <option value="Thấp">Thấp</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn-primary">
              + Thêm vào lịch
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
}

export default Today;
