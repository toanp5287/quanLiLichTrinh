import { useState } from "react";
import { addDays, format, isToday, subDays } from "date-fns";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import TodaySchedule, { type TodayFilter } from "../component/TodaySchedule";
import { dayScheduleQuery } from "../queries/scheduleQuery";

function Today() {
  const { t, i18n } = useTranslation();
  const queryClient = useQueryClient();
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());
  const [filter, setFilter] = useState<TodayFilter>("ALL");

  const prefetchDay = (targetDate: Date) => {
    const apiDate = format(targetDate, "yyyy-MM-dd");
    queryClient.prefetchQuery(dayScheduleQuery(apiDate));
  };

  const todayFlag = isToday(selectedDate);
  const formattedFullDate = new Intl.DateTimeFormat(i18n.language, {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(selectedDate);
  const formattedShortDate = new Intl.DateTimeFormat(i18n.language, {
    day: "2-digit",
    month: "2-digit",
  }).format(selectedDate);

  return (
    <div className="page-view page-today">
      <header className="topbar">
        <div className="page-title">
          <h1>
            {todayFlag
              ? t("today.titleToday")
              : t("today.titleDate", { date: formattedShortDate })}
          </h1>
          <p>{formattedFullDate}</p>
        </div>

        <div className="topbar-actions">
          <div className="date-switcher">
            <button
              type="button"
              className="icon-btn"
              data-tooltip={t("today.prevDay")}
              aria-label={t("today.prevDayAria")}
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
              {t("common.today")}
            </button>
            <button
              type="button"
              className="icon-btn"
              data-tooltip={t("today.nextDay")}
              aria-label={t("today.nextDayAria")}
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
              {t("today.filterAll")}
            </button>
            <button
              type="button"
              className={`pill${filter === "PENDING" ? " active" : ""}`}
              onClick={() => setFilter("PENDING")}
            >
              {t("today.filterPending")}
            </button>
            <button
              type="button"
              className={`pill${filter === "HIGH" ? " active" : ""}`}
              onClick={() => setFilter("HIGH")}
            >
              {t("today.filterHigh")}
            </button>
          </div>
        </div>
      </header>

      <TodaySchedule selectedDate={selectedDate} filter={filter} />
    </div>
  );
}

export default Today;
