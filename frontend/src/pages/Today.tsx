import { useState } from "react";
import { addDays, format, isToday, subDays } from "date-fns";
import { useQueryClient } from "@tanstack/react-query";
import TodaySchedule, { type TodayFilter } from "../component/TodaySchedule";
import { dayScheduleQuery } from "../queries/scheduleQuery";

const WEEKDAY_VN = [
  "Chủ Nhật",
  "Thứ Hai",
  "Thứ Ba",
  "Thứ Tư",
  "Thứ Năm",
  "Thứ Sáu",
  "Thứ Bảy",
];

function formatVietnameseDate(date: Date): string {
  const weekday = WEEKDAY_VN[date.getDay()];
  return `${weekday}, ${format(date, "dd")} Tháng ${format(date, "MM")}, ${format(date, "yyyy")}`;
}

function Today() {
  const queryClient = useQueryClient();
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());
  const [filter, setFilter] = useState<TodayFilter>("ALL");

  const prefetchDay = (targetDate: Date) => {
    const apiDate = format(targetDate, "yyyy-MM-dd");
    queryClient.prefetchQuery(dayScheduleQuery(apiDate));
  };

  const todayFlag = isToday(selectedDate);

  return (
    <div className="page-view page-today">
      <header className="topbar">
        <div className="page-title">
          <h1>{todayFlag ? "Lịch trình hôm nay" : `Lịch trình ngày ${format(selectedDate, "dd/MM")}`}</h1>
          <p>{formatVietnameseDate(selectedDate)}</p>
        </div>

        <div className="topbar-actions">
          <div className="date-switcher">
            <button
              type="button"
              className="icon-btn"
              data-tooltip="Hôm qua"
              aria-label="Ngày trước"
              onClick={() => setSelectedDate((prev) => subDays(prev, 1))}
              onMouseEnter={() => prefetchDay(subDays(selectedDate, 1))}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              type="button"
              className="btn-outline"
              onClick={() => setSelectedDate(new Date())}
            >
              Hôm nay
            </button>
            <button
              type="button"
              className="icon-btn"
              data-tooltip="Ngày mai"
              aria-label="Ngày sau"
              onClick={() => setSelectedDate((prev) => addDays(prev, 1))}
              onMouseEnter={() => prefetchDay(addDays(selectedDate, 1))}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>

          <div className="filter-pills">
            <button
              type="button"
              className={`pill${filter === "ALL" ? " active" : ""}`}
              onClick={() => setFilter("ALL")}
            >
              Tất cả
            </button>
            <button
              type="button"
              className={`pill${filter === "PENDING" ? " active" : ""}`}
              onClick={() => setFilter("PENDING")}
            >
              Chưa xong
            </button>
            <button
              type="button"
              className={`pill${filter === "HIGH" ? " active" : ""}`}
              onClick={() => setFilter("HIGH")}
            >
              Ưu tiên cao
            </button>
          </div>
        </div>
      </header>

      <TodaySchedule selectedDate={selectedDate} filter={filter} />
    </div>
  );
}

export default Today;
