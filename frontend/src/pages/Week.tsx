function Week() {
  return (
    <div className="page-view page-week">
      <header className="topbar">
        <div className="page-title">
          <h1>Lịch trình theo tuần</h1>
          <p>Tuần 48 • 23/11 – 29/11/2026</p>
        </div>
        <div className="topbar-actions">
          <div className="date-switcher">
            <button type="button" className="icon-btn" data-tooltip="Tuần trước" aria-label="Tuần trước">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button type="button" className="btn-outline">Tuần này</button>
            <button type="button" className="icon-btn" data-tooltip="Tuần sau" aria-label="Tuần sau">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <section className="panel">
        <div className="week-scroll">
          <div className="week-grid">
            <div className="day-col">
              <div className="day-head">
                <span>Thứ 2</span>
                <strong>23</strong>
              </div>
              <div className="day-events">
                <div className="week-event ev-blue">
                  <small>08:30</small>
                  <p>Họp lên kế hoạch tuần</p>
                </div>
                <div className="week-event ev-purple">
                  <small>14:00</small>
                  <p>Khởi tạo Repo &amp; Backend</p>
                </div>
              </div>
            </div>

            <div className="day-col">
              <div className="day-head">
                <span>Thứ 3</span>
                <strong>24</strong>
              </div>
              <div className="day-events">
                <div className="week-event ev-green">
                  <small>09:00</small>
                  <p>Học TypeScript nâng cao</p>
                </div>
                <div className="week-event ev-amber">
                  <small>17:30</small>
                  <p>Tập thể dục</p>
                </div>
              </div>
            </div>

            <div className="day-col">
              <div className="day-head">
                <span>Thứ 4</span>
                <strong>25</strong>
              </div>
              <div className="day-events">
                <div className="week-event ev-purple">
                  <small>10:00</small>
                  <p>Kết nối Neon PostgreSQL</p>
                </div>
              </div>
            </div>

            <div className="day-col">
              <div className="day-head">
                <span>Thứ 5</span>
                <strong>26</strong>
              </div>
              <div className="day-events">
                <div className="week-event ev-blue">
                  <small>08:00</small>
                  <p>Review code API</p>
                </div>
                <div className="week-event ev-green">
                  <small>20:00</small>
                  <p>Luyện nghe tiếng Anh</p>
                </div>
              </div>
            </div>

            <div className="day-col">
              <div className="day-head">
                <span>Thứ 6</span>
                <strong>27</strong>
              </div>
              <div className="day-events">
                <div className="week-event ev-purple">
                  <small>09:30</small>
                  <p>Thiết kế UI Dark Mode</p>
                </div>
              </div>
            </div>

            <div className="day-col is-today">
              <div className="day-head">
                <span>Thứ 7</span>
                <strong>28</strong>
              </div>
              <div className="day-events">
                <div className="week-event ev-blue">
                  <small>08:00</small>
                  <p>Schema Prisma</p>
                </div>
                <div className="week-event ev-purple">
                  <small>10:00</small>
                  <p>API CRUD Task</p>
                </div>
                <div className="week-event ev-amber">
                  <small>17:30</small>
                  <p>Chạy bộ 5km</p>
                </div>
              </div>
            </div>

            <div className="day-col">
              <div className="day-head">
                <span>Chủ nhật</span>
                <strong>29</strong>
              </div>
              <div className="day-events">
                <div className="week-event ev-amber">
                  <small>09:00</small>
                  <p>Tổng kết tuần &amp; nghỉ ngơi</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Week;
