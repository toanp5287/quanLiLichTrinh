import { useEffect, useMemo, type CSSProperties } from "react";
import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query";
import { addWeeks, eachDayOfInterval, format, isToday, subWeeks } from "date-fns";
import { AlertCircle, Check } from "lucide-react";
import { useTranslation } from "react-i18next";
import { weekScheduleQuery, type ScheduleItem } from "../queries/scheduleQuery";

interface WeeklyScheduleProps {
    monday: Date;
    sunday: Date;
}

function WeeklySchedule({ monday, sunday }: WeeklyScheduleProps) {
    const { t, i18n } = useTranslation();
    const queryClient = useQueryClient();
    const apiDate = format(monday, "yyyy-MM-dd");
    const days = useMemo(() => {
        return eachDayOfInterval({ start: monday, end: sunday });
    }, [monday.getTime(), sunday.getTime()]);

    const weekdayFormatter = useMemo(
        () => new Intl.DateTimeFormat(i18n.language, { weekday: "short" }),
        [i18n.language]
    );
    const fullDateFormatter = useMemo(
        () =>
            new Intl.DateTimeFormat(i18n.language, {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
            }),
        [i18n.language]
    );

    const { data: schedules = [], isLoading, isError } = useQuery({
        ...weekScheduleQuery(apiDate),
        placeholderData: keepPreviousData,
    });

    useEffect(() => {
        const prevApiDate = format(subWeeks(monday, 1), "yyyy-MM-dd");
        const nextApiDate = format(addWeeks(monday, 1), "yyyy-MM-dd");

        queryClient.prefetchQuery(weekScheduleQuery(prevApiDate));
        queryClient.prefetchQuery(weekScheduleQuery(nextApiDate));
    }, [apiDate, queryClient]);

    const groupedByDate = useMemo(() => {
        const map: Record<string, ScheduleItem[]> = {};

        for (const item of schedules) {
            const dateKey = item.date.slice(0, 10);
            if (!map[dateKey]) map[dateKey] = [];
            map[dateKey].push(item);
        }

        for (const key of Object.keys(map)) {
            map[key].sort((a, b) => a.startTime.localeCompare(b.startTime));
        }

        return map;
    }, [schedules]);

    const totalTasks = schedules.length;
    const totalDone = useMemo(
        () => schedules.filter((item) => item.status === "DONE").length,
        [schedules]
    );

    if (isLoading) {
        return (
            <section className="panel week-panel" aria-busy="true" aria-label={t("week.loadingAria")}>
                <div className="panel-header">
                    <h2>{t("week.overviewTitle")}</h2>
                    <span className="badge">{t("common.loading")}</span>
                </div>
                <div className="week-scroll">
                    <div className="week-grid">
                        {days.map((day) => {
                            const dateKey = format(day, "yyyy-MM-dd");
                            return (
                                <div key={dateKey} className="day-col day-col-skeleton">
                                    <div className="day-head">
                                        <div className="day-head-left">
                                            <span className="day-label">{weekdayFormatter.format(day)}</span>
                                            <span className="skeleton-line skeleton-xs" />
                                        </div>
                                        <span className="skeleton-box" />
                                    </div>
                                    <div className="day-events">
                                        <div className="skeleton-event" />
                                        <div className="skeleton-event" />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        );
    }

    if (isError) {
        return (
            <section className="panel week-panel">
                <div className="week-error-state" role="alert">
                    <AlertCircle size={16} />
                    <span>{t("week.loadError")}</span>
                </div>
            </section>
        );
    }

    return (
        <section className="panel week-panel">
            <div className="panel-header">
                <h2>{t("week.overviewTitle")}</h2>
                <div className="week-panel-badges">
                    <span className="badge">{t("week.taskCount", { count: totalTasks })}</span>
                    {totalTasks > 0 && (
                        <span className="badge badge-done">
                            {t("week.doneCount", { done: totalDone, total: totalTasks })}
                        </span>
                    )}
                </div>
            </div>

            <div className="week-scroll">
                <div className="week-grid">
                    {days.map((day, index) => {
                        const dateKey = format(day, "yyyy-MM-dd");
                        const dayTasks = groupedByDate[dateKey] ?? [];
                        const today = isToday(day);
                        const isWeekend = index >= 5;

                        return (
                            <div
                                key={dateKey}
                                className={`day-col${today ? " is-today" : ""}${isWeekend ? " is-weekend" : ""}`}
                            >
                                <div className="day-head">
                                    <div className="day-head-left">
                                        <span className="day-label">{weekdayFormatter.format(day)}</span>
                                        <span className="day-sub">
                                            {dayTasks.length > 0
                                                ? t("week.dayTasks", { count: dayTasks.length })
                                                : t("week.dayEmptySub")}
                                        </span>
                                    </div>
                                    <strong className="day-num" title={fullDateFormatter.format(day)}>
                                        {format(day, "dd")}
                                    </strong>
                                </div>

                                <div className="day-events">
                                    {dayTasks.length === 0 ? (
                                        <p className="day-empty">{t("week.noSchedule")}</p>
                                    ) : (
                                        dayTasks.map((task) => {
                                            const eventColor = task.category?.color ?? "#3b82f6";
                                            const statusClass = `status-${task.status.toLowerCase()}`;

                                            return (
                                                <article
                                                    key={task.id}
                                                    className={`week-event ${statusClass}`}
                                                    style={{ "--event-color": eventColor } as CSSProperties}
                                                    title={task.description || task.title}
                                                >
                                                    <div className="week-event-head">
                                                        <small className="week-event-time">
                                                            {task.startTime} – {task.endTime}
                                                        </small>

                                                        {task.status === "DONE" && (
                                                            <span
                                                                className="week-event-status is-done"
                                                                title={t("status.DONE")}
                                                            >
                                                                <Check size={12} strokeWidth={2.5} />
                                                            </span>
                                                        )}
                                                        {task.status === "MISSED" && (
                                                            <span
                                                                className="week-event-status is-missed"
                                                                title={t("status.MISSED")}
                                                            >
                                                                <AlertCircle size={12} strokeWidth={2.2} />
                                                            </span>
                                                        )}
                                                        {task.status === "IN_PROGRESS" && (
                                                            <span
                                                                className="week-event-dot is-progress"
                                                                title={t("status.IN_PROGRESS")}
                                                            />
                                                        )}
                                                    </div>

                                                    <p className="week-event-title">{task.title}</p>

                                                    {(task.category || task.priority === "HIGH") && (
                                                        <div className="week-event-meta">
                                                            {task.category && (
                                                                <span className="week-event-cat">
                                                                    <span
                                                                        className="week-event-cat-dot"
                                                                        style={{ backgroundColor: eventColor }}
                                                                    />
                                                                    <span className="week-event-cat-name">
                                                                        {task.category.name}
                                                                    </span>
                                                                </span>
                                                            )}
                                                            {task.priority === "HIGH" && (
                                                                <span className="week-event-prio">
                                                                    {t("priority.short.HIGH")}
                                                                </span>
                                                            )}
                                                        </div>
                                                    )}
                                                </article>
                                            );
                                        })
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default WeeklySchedule;
