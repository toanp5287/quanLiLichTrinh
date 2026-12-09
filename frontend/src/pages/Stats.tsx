import { useMemo, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { eachDayOfInterval, format, parseISO } from "date-fns";
import { useTranslation } from "react-i18next";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import axiosClient from "../api/axiosClient";
import type { ScheduleItem } from "../queries/scheduleQuery";

type StatsRange = "week" | "month";

interface StatsApiResponse {
  range: StatsRange;
  startDate: string;
  endDate: string;
  items: ScheduleItem[];
}

interface DailyPoint {
  dateKey: string;
  label: string;
  fullDate: string;
  done: number;
  pending: number;
  total: number;
  hours: number;
}

interface CategoryStat {
  id: string;
  name: string;
  color: string;
  minutes: number;
  hours: number;
  percent: number;
  count: number;
}

const TOOLTIP_STYLE = {
  backgroundColor: "var(--bg-surface)",
  border: "1px solid var(--border-default)",
  borderRadius: "var(--radius-md)",
  color: "var(--text-primary)",
  boxShadow: "var(--shadow-md)",
  fontSize: "12.5px",
};

function Stats() {
  const { t, i18n } = useTranslation();
  const [range, setRange] = useState<StatsRange>("week");

  const { data, isLoading, isError } = useQuery<StatsApiResponse>({
    queryKey: ["schedules", "stats", range],
    queryFn: async () => {
      const res = await axiosClient.get("/api/schedule/stats", {
        params: { range },
      });
      return res.data.data;
    },
    staleTime: 5 * 60 * 1000,
    placeholderData: keepPreviousData,
  });

  const items = data?.items ?? [];

  const weekdayShortFormatter = useMemo(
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
  const shortDateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(i18n.language, {
        day: "2-digit",
        month: "2-digit",
      }),
    [i18n.language]
  );

  const dailyData = useMemo<DailyPoint[]>(() => {
    if (!data?.startDate || !data?.endDate) return [];

    const start = parseISO(data.startDate);
    const end = parseISO(data.endDate);
    const intervalDays = eachDayOfInterval({ start, end });

    const byDate: Record<string, ScheduleItem[]> = {};
    for (const item of items) {
      const key = item.date.slice(0, 10);
      if (!byDate[key]) byDate[key] = [];
      byDate[key].push(item);
    }

    return intervalDays.map((day) => {
      const dateKey = format(day, "yyyy-MM-dd");
      const dayItems = byDate[dateKey] ?? [];
      const done = dayItems.filter((item) => item.status === "DONE").length;
      const total = dayItems.length;
      const pending = total - done;
      const totalMin = dayItems.reduce((sum, item) => sum + (item.durationMin || 0), 0);

      return {
        dateKey,
        label: range === "week" ? weekdayShortFormatter.format(day) : format(day, "dd"),
        fullDate: fullDateFormatter.format(day),
        done,
        pending,
        total,
        hours: Number((totalMin / 60).toFixed(1)),
      };
    });
  }, [data?.startDate, data?.endDate, items, range, weekdayShortFormatter, fullDateFormatter]);

  const categoryStats = useMemo<CategoryStat[]>(() => {
    const map = new Map<
      string,
      { id: string; name: string; color: string; minutes: number; count: number }
    >();

    for (const item of items) {
      const id = item.category?.id ?? "uncategorized";
      const name = item.category?.name ?? t("stats.uncategorized");
      const color = item.category?.color ?? "#3b82f6";
      const prev = map.get(id);
      if (prev) {
        prev.minutes += item.durationMin || 0;
        prev.count += 1;
      } else {
        map.set(id, {
          id,
          name,
          color,
          minutes: item.durationMin || 0,
          count: 1,
        });
      }
    }

    const totalMinutes = Array.from(map.values()).reduce((sum, c) => sum + c.minutes, 0);

    return Array.from(map.values())
      .sort((a, b) => b.minutes - a.minutes)
      .map((entry) => ({
        ...entry,
        hours: Number((entry.minutes / 60).toFixed(1)),
        percent: totalMinutes > 0 ? Math.round((entry.minutes / totalMinutes) * 100) : 0,
      }));
  }, [items, t]);

  const kpi = useMemo(() => {
    const total = items.length;
    const done = items.filter((i) => i.status === "DONE").length;
    const missed = items.filter((i) => i.status === "MISSED").length;
    const pending = total - done;
    const rate = total > 0 ? Math.round((done / total) * 100) : 0;
    const totalMin = items.reduce((sum, i) => sum + (i.durationMin || 0), 0);
    const totalHours = Number((totalMin / 60).toFixed(1));
    const daysCount = Math.max(dailyData.length, range === "week" ? 7 : 30);
    const avgHours = Number((totalHours / daysCount).toFixed(1));
    const activeDays = dailyData.filter((d) => d.total > 0).length;

    return {
      total,
      done,
      missed,
      pending,
      rate,
      totalHours,
      avgHours,
      activeDays,
      daysCount,
    };
  }, [items, dailyData, range]);

  const rangeSubtitle = data
    ? t("stats.rangeSubtitle", {
        rangeLabel: range === "week" ? t("common.thisWeek") : t("common.thisMonth"),
        start: shortDateFormatter.format(parseISO(data.startDate)),
        end: fullDateFormatter.format(parseISO(data.endDate)),
      })
    : range === "week"
      ? t("stats.weekOverview")
      : t("stats.monthOverview");

  return (
    <div className="page-view page-stats">
      <header className="topbar">
        <div className="page-title">
          <h1>{t("stats.title")}</h1>
          <p>{rangeSubtitle}</p>
        </div>

        <div className="filter-pills">
          <button
            type="button"
            className={`pill${range === "week" ? " active" : ""}`}
            onClick={() => setRange("week")}
          >
            {t("common.thisWeek")}
          </button>
          <button
            type="button"
            className={`pill${range === "month" ? " active" : ""}`}
            onClick={() => setRange("month")}
          >
            {t("common.thisMonth")}
          </button>
        </div>
      </header>

      {isError && (
        <div className="week-error-state" role="alert">
          {t("stats.loadError")}
        </div>
      )}

      <div className="kpi-grid">
        <div className="kpi-card">
          <span>{t("stats.kpiCompleted")}</span>
          <strong>
            {kpi.done} / {kpi.total}
          </strong>
          <small className={kpi.pending === 0 && kpi.total > 0 ? "up" : undefined}>
            {kpi.total === 0
              ? t("stats.kpiNoTasks")
              : kpi.pending === 0
                ? t("stats.kpiAllDone")
                : t("stats.kpiRemaining", { count: kpi.pending })}
          </small>
        </div>

        <div className="kpi-card">
          <span>{t("stats.kpiRate")}</span>
          <strong>{kpi.rate}%</strong>
          <small className={kpi.rate >= 70 ? "up" : undefined}>
            {kpi.missed > 0
              ? t("stats.kpiMissed", { count: kpi.missed })
              : t("stats.kpiNoMissed")}
          </small>
        </div>

        <div className="kpi-card">
          <span>{t("stats.kpiFocusHours")}</span>
          <strong>
            {kpi.totalHours}
            {t("common.hourUnit")}
          </strong>
          <small>{t("stats.kpiAvgPerDay", { hours: kpi.avgHours })}</small>
        </div>

        <div className="kpi-card">
          <span>{t("stats.kpiActiveDays")}</span>
          <strong>
            {kpi.activeDays} / {kpi.daysCount}
          </strong>
          <small className={kpi.activeDays > 0 ? "up" : undefined}>
            {categoryStats.length > 0
              ? t("stats.kpiTopCategory", { name: categoryStats[0].name })
              : t("stats.kpiNoCategory")}
          </small>
        </div>
      </div>

      <div className="stats-grid">
        <section className="panel">
          <div className="panel-header">
            <h2>{t("stats.chartDailyTasks")}</h2>
            <span className="badge">{t("stats.chartTaskBadge", { count: kpi.total })}</span>
          </div>

          {isLoading ? (
            <div className="chart-empty">{t("stats.chartLoading")}</div>
          ) : (
            <div className="chart-box">
              <ResponsiveContainer width="100%" height={270}>
                <BarChart
                  data={dailyData}
                  margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                  barCategoryGap={range === "week" ? "28%" : "16%"}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--border-subtle)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: "var(--text-muted)", fontSize: 12 }}
                    axisLine={{ stroke: "var(--border-subtle)" }}
                    tickLine={false}
                    interval={range === "month" ? 2 : 0}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fill: "var(--text-muted)", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={TOOLTIP_STYLE}
                    cursor={{ fill: "var(--bg-hover)", opacity: 0.45 }}
                    labelFormatter={(_, payload) =>
                      payload?.[0]?.payload?.fullDate
                        ? t("stats.tooltipDate", { date: payload[0].payload.fullDate })
                        : ""
                    }
                  />
                  <Legend
                    iconType="circle"
                    wrapperStyle={{ fontSize: "12px", paddingTop: "10px", color: "var(--text-secondary)" }}
                  />
                  <Bar
                    dataKey="done"
                    name={t("stats.legendDone")}
                    stackId="tasks"
                    fill="var(--success)"
                    radius={[0, 0, 4, 4]}
                  />
                  <Bar
                    dataKey="pending"
                    name={t("stats.legendPending")}
                    stackId="tasks"
                    fill="var(--accent)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>

        <section className="panel">
          <div className="panel-header">
            <h2>{t("stats.chartTimeAllocation")}</h2>
            <span className="badge">
              {kpi.totalHours}
              {t("common.hourUnit")}
            </span>
          </div>

          {isLoading ? (
            <div className="chart-empty">{t("stats.chartLoading")}</div>
          ) : categoryStats.length === 0 ? (
            <div className="chart-empty">{t("stats.chartNoAllocation")}</div>
          ) : (
            <div className="pie-panel-body">
              <div className="chart-box chart-box-pie">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={categoryStats}
                      dataKey="hours"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={54}
                      outerRadius={82}
                      paddingAngle={3}
                      stroke="var(--bg-surface)"
                      strokeWidth={2}
                    >
                      {categoryStats.map((entry) => (
                        <Cell key={entry.id} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={TOOLTIP_STYLE}
                      formatter={(value) => [
                        `${value ?? 0}${t("common.hourUnit")}`,
                        t("stats.tooltipDuration"),
                      ]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="breakdown-list">
                {categoryStats.map((cat) => (
                  <div className="breakdown-item" key={cat.id}>
                    <div className="breakdown-head">
                      <span className="breakdown-label">
                        <span
                          className="breakdown-dot"
                          style={{ backgroundColor: cat.color }}
                        />
                        {cat.name}
                      </span>
                      <strong>
                        {cat.hours}
                        {t("common.hourUnit")} ({cat.percent}%)
                      </strong>
                    </div>

                    <div className="progress-track small">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${cat.percent}%`,
                          backgroundColor: cat.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>

      <section className="panel">
        <div className="panel-header">
          <h2>{t("stats.chartFocusTrend")}</h2>
          <span className="badge">{t("stats.chartAvgBadge", { hours: kpi.avgHours })}</span>
        </div>

        {isLoading ? (
          <div className="chart-empty">{t("stats.chartLoading")}</div>
        ) : (
          <div className="chart-box">
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart
                data={dailyData}
                margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="focusHoursGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.32} />
                    <stop offset="95%" stopColor="var(--accent)" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--border-subtle)"
                  vertical={false}
                />
                <XAxis
                  dataKey="label"
                  tick={{ fill: "var(--text-muted)", fontSize: 12 }}
                  axisLine={{ stroke: "var(--border-subtle)" }}
                  tickLine={false}
                  interval={range === "month" ? 2 : 0}
                />
                <YAxis
                  unit="h"
                  tick={{ fill: "var(--text-muted)", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={TOOLTIP_STYLE}
                  labelFormatter={(_, payload) =>
                    payload?.[0]?.payload?.fullDate
                      ? t("stats.tooltipDate", { date: payload[0].payload.fullDate })
                      : ""
                  }
                  formatter={(value) => [
                    `${value ?? 0}${t("common.hourUnit")}`,
                    t("stats.tooltipFocusHours"),
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="hours"
                  name={t("stats.tooltipFocusHours")}
                  stroke="var(--accent)"
                  strokeWidth={2.2}
                  fill="url(#focusHoursGradient)"
                  activeDot={{ r: 5, fill: "var(--accent)", stroke: "var(--bg-surface)", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>
    </div>
  );
}

export default Stats;
