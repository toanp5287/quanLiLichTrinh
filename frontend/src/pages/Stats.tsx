function Stats() {
  return (
    <div className="page-view page-stats">
      <header className="topbar">
        <div className="page-title">
          <h1>Thống kê hiệu suất</h1>
          <p>Tổng quan 7 ngày gần nhất</p>
        </div>

        <div className="filter-pills">
          <button type="button" className="pill active">
            Tuần này
          </button>
          <button type="button" className="pill">
            Tháng này
          </button>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <span>Việc hoàn thành</span>
          <strong>25 / 36</strong>
          <small className="up">+14% so với tuần trước</small>
        </div>

        <div className="kpi-card">
          <span>Tỉ lệ đúng hạn</span>
          <strong>86%</strong>
          <small className="up">Ổn định</small>
        </div>

        <div className="kpi-card">
          <span>Tổng giờ tập trung</span>
          <strong>32.5h</strong>
          <small>Trung bình 4.6h / ngày</small>
        </div>

        <div className="kpi-card">
          <span>Chuỗi ngày liên tiếp</span>
          <strong>12 ngày</strong>
          <small className="up">Kỷ lục mới</small>
        </div>
      </div>

      {/* Statistics Grid */}
      <div className="stats-grid">
        {/* Biểu đồ công việc hoàn thành */}
        <section className="panel">
          <div className="panel-header">
            <h2>Số công việc hoàn thành theo ngày</h2>
          </div>

          <div className="bar-chart">
            <div className="bar-item">
              <div className="bar-col">
                <div className="bar-fill" style={{ height: "60%" }}>
                  <span>3</span>
                </div>
              </div>
              <label>T2</label>
            </div>

            <div className="bar-item">
              <div className="bar-col">
                <div className="bar-fill" style={{ height: "80%" }}>
                  <span>4</span>
                </div>
              </div>
              <label>T3</label>
            </div>

            <div className="bar-item">
              <div className="bar-col">
                <div className="bar-fill" style={{ height: "40%" }}>
                  <span>2</span>
                </div>
              </div>
              <label>T4</label>
            </div>

            <div className="bar-item">
              <div className="bar-col">
                <div className="bar-fill" style={{ height: "100%" }}>
                  <span>5</span>
                </div>
              </div>
              <label>T5</label>
            </div>

            <div className="bar-item">
              <div className="bar-col">
                <div className="bar-fill" style={{ height: "80%" }}>
                  <span>4</span>
                </div>
              </div>
              <label>T6</label>
            </div>

            <div className="bar-item">
              <div className="bar-col">
                <div className="bar-fill active" style={{ height: "70%" }}>
                  <span>4</span>
                </div>
              </div>
              <label>T7</label>
            </div>

            <div className="bar-item">
              <div className="bar-col">
                <div className="bar-fill" style={{ height: "60%" }}>
                  <span>3</span>
                </div>
              </div>
              <label>CN</label>
            </div>
          </div>
        </section>

        {/* Phân bổ thời gian */}
        <section className="panel">
          <div className="panel-header">
            <h2>Phân bổ thời gian</h2>
          </div>

          <div className="breakdown-list">
            <div className="breakdown-item">
              <div className="breakdown-head">
                <span>Dự án</span>
                <strong>14h (43%)</strong>
              </div>

              <div className="progress-track small">
                <div
                  className="progress-fill"
                  style={{
                    width: "43%",
                    background: "#8b5cf6",
                  }}
                ></div>
              </div>
            </div>

            <div className="breakdown-item">
              <div className="breakdown-head">
                <span>Công việc</span>
                <strong>9h (28%)</strong>
              </div>

              <div className="progress-track small">
                <div
                  className="progress-fill"
                  style={{
                    width: "28%",
                    background: "#3b82f6",
                  }}
                ></div>
              </div>
            </div>

            <div className="breakdown-item">
              <div className="breakdown-head">
                <span>Học tập</span>
                <strong>6h (18%)</strong>
              </div>

              <div className="progress-track small">
                <div
                  className="progress-fill"
                  style={{
                    width: "18%",
                    background: "#10b981",
                  }}
                ></div>
              </div>
            </div>

            <div className="breakdown-item">
              <div className="breakdown-head">
                <span>Cá nhân</span>
                <strong>3.5h (11%)</strong>
              </div>

              <div className="progress-track small">
                <div
                  className="progress-fill"
                  style={{
                    width: "11%",
                    background: "#f59e0b",
                  }}
                ></div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Stats;
