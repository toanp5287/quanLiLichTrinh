import React, { useEffect, useMemo, useState } from "react";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { addDays, format, subDays } from "date-fns";
import axiosClient from "../api/axiosClient";
import {
    dayScheduleQuery,
    type ScheduleCategory,
    type ScheduleItem,
} from "../queries/scheduleQuery";

export type TodayFilter = "ALL" | "PENDING" | "HIGH";

interface TodayScheduleProps {
    selectedDate: Date;
    filter: TodayFilter;
}

interface ApiErrorResponse {
    message?: string;
    errors?: Record<string, string[] | undefined>;
}

const PRIORITY_LABELS: Record<ScheduleItem["priority"], string> = {
    HIGH: "Ưu tiên cao",
    MEDIUM: "Trung bình",
    LOW: "Thấp",
};

export default function TodaySchedule({ selectedDate, filter }: TodayScheduleProps) {
    const queryClient = useQueryClient();
    const apiDate = format(selectedDate, "yyyy-MM-dd");

    // Form state (used for both creating and editing)
    const [editingTask, setEditingTask] = useState<ScheduleItem | null>(null);
    const [title, setTitle] = useState("");
    const [startTime, setStartTime] = useState("09:00");
    const [endTime, setEndTime] = useState("10:30");
    const [categoryId, setCategoryId] = useState("");
    const [priority, setPriority] = useState<ScheduleItem["priority"]>("MEDIUM");
    const [formError, setFormError] = useState("");
    const [actionError, setActionError] = useState("");

    const {
        data: schedule = [],
        isLoading,
        isError,
    } = useQuery<ScheduleItem[]>({
        ...dayScheduleQuery(apiDate),
        placeholderData: keepPreviousData,
    });

    const { data: categories = [] } = useQuery<ScheduleCategory[]>({
        queryKey: ["categories"],
        queryFn: async () => (await axiosClient.get("/api/category")).data.data,
        staleTime: 5 * 60 * 1000,
        retry: false,
    });

    useEffect(() => {
        const prevDate = format(subDays(selectedDate, 1), "yyyy-MM-dd");
        const nextDate = format(addDays(selectedDate, 1), "yyyy-MM-dd");
        queryClient.prefetchQuery(dayScheduleQuery(prevDate));
        queryClient.prefetchQuery(dayScheduleQuery(nextDate));
    }, [apiDate, queryClient]);

    // Reset edit state when switching to another day
    useEffect(() => {
        setEditingTask(null);
        setFormError("");
        setActionError("");
    }, [apiDate]);

    const resetForm = () => {
        setEditingTask(null);
        setTitle("");
        setStartTime("09:00");
        setEndTime("10:30");
        setCategoryId("");
        setPriority("MEDIUM");
        setFormError("");
    };

    const parseErrorMessage = (err: unknown, fallback: string) => {
        if (axios.isAxiosError<ApiErrorResponse>(err)) {
            const data = err.response?.data;
            const firstFieldErr = data?.errors
                ? Object.values(data.errors).flat().find(Boolean)
                : undefined;
            return data?.message || firstFieldErr || fallback;
        }
        return fallback;
    };

    const createMutation = useMutation({
        mutationFn: async (payload: {
            title: string;
            date: string;
            startTime: string;
            endTime: string;
            priority: ScheduleItem["priority"];
            categoryId: string | null;
        }) => (await axiosClient.post("/api/schedule", payload)).data,
        onSuccess: () => {
            resetForm();
            queryClient.invalidateQueries({ queryKey: ["schedules"] });
        },
        onError: (err) => {
            setFormError(parseErrorMessage(err, "Thêm lịch trình thất bại"));
        },
    });

    const updateMutation = useMutation({
        mutationFn: async ({
            id,
            payload,
        }: {
            id: string;
            payload: Partial<{
                title: string;
                startTime: string;
                endTime: string;
                priority: ScheduleItem["priority"];
                status: ScheduleItem["status"];
                categoryId: string | null;
            }>;
        }) => (await axiosClient.patch(`/api/schedule/${id}`, payload)).data,
        onSuccess: (_, variables) => {
            setActionError("");
            if (editingTask && editingTask.id === variables.id && variables.payload.title !== undefined) {
                resetForm();
            }
            queryClient.invalidateQueries({ queryKey: ["schedules"] });
        },
        onError: (err, variables) => {
            const msg = parseErrorMessage(err, "Cập nhật lịch trình thất bại");
            if (variables.payload.title !== undefined) {
                setFormError(msg);
            } else {
                setActionError(msg);
            }
        },
    });

    const deleteMutation = useMutation({
        mutationFn: async (id: string) => (await axiosClient.delete(`/api/schedule/${id}`)).data,
        onSuccess: (_, id) => {
            setActionError("");
            if (editingTask?.id === id) {
                resetForm();
            }
            queryClient.invalidateQueries({ queryKey: ["schedules"] });
        },
        onError: (err) => {
            setActionError(parseErrorMessage(err, "Xóa lịch trình thất bại"));
        },
    });

    const sortedSchedules = useMemo(
        () => [...schedule].sort((a, b) => a.startTime.localeCompare(b.startTime)),
        [schedule]
    );

    const filteredSchedules = useMemo(() => {
        if (filter === "PENDING") {
            return sortedSchedules.filter((item) => item.status !== "DONE");
        }
        if (filter === "HIGH") {
            return sortedSchedules.filter((item) => item.priority === "HIGH");
        }
        return sortedSchedules;
    }, [sortedSchedules, filter]);

    const { totalCount, doneCount, remainingCount, progressPercent, totalHoursLabel } = useMemo(() => {
        const total = sortedSchedules.length;
        const done = sortedSchedules.filter((item) => item.status === "DONE").length;
        const remaining = total - done;
        const percent = total > 0 ? Math.round((done / total) * 100) : 0;
        const totalMin = sortedSchedules.reduce((sum, item) => sum + (item.durationMin || 0), 0);
        const hours = Number((totalMin / 60).toFixed(1));
        return {
            totalCount: total,
            doneCount: done,
            remainingCount: remaining,
            progressPercent: percent,
            totalHoursLabel: `${hours}h`,
        };
    }, [sortedSchedules]);

    const handleToggleStatus = (item: ScheduleItem) => {
        const nextStatus: ScheduleItem["status"] = item.status === "DONE" ? "TODO" : "DONE";
        updateMutation.mutate({ id: item.id, payload: { status: nextStatus } });
    };

    const handleStartEdit = (e: React.MouseEvent, item: ScheduleItem) => {
        e.preventDefault();
        e.stopPropagation();
        setEditingTask(item);
        setTitle(item.title);
        setStartTime(item.startTime);
        setEndTime(item.endTime);
        setCategoryId(item.category?.id ?? "");
        setPriority(item.priority);
        setFormError("");
    };

    const handleDelete = (e: React.MouseEvent, id: string) => {
        e.preventDefault();
        e.stopPropagation();
        deleteMutation.mutate(id);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormError("");

        const trimmedTitle = title.trim();
        if (!trimmedTitle) {
            setFormError("Vui lòng nhập tên công việc");
            return;
        }
        if (!startTime || !endTime || endTime <= startTime) {
            setFormError("Giờ kết thúc phải sau giờ bắt đầu");
            return;
        }

        if (editingTask) {
            updateMutation.mutate({
                id: editingTask.id,
                payload: {
                    title: trimmedTitle,
                    startTime,
                    endTime,
                    priority,
                    categoryId: categoryId || null,
                },
            });
        } else {
            createMutation.mutate({
                title: trimmedTitle,
                date: apiDate,
                startTime,
                endTime,
                priority,
                categoryId: categoryId || null,
            });
        }
    };

    const isSubmitting = createMutation.isPending || updateMutation.isPending;

    return (
        <div className="workspace-grid">
            {/* Danh sách công việc */}
            <section className="panel">
                <div className="panel-header">
                    <h2>Khung giờ trong ngày</h2>
                    <span className="badge">
                        {filter === "ALL"
                            ? `${totalCount} công việc`
                            : `${filteredSchedules.length} / ${totalCount} công việc`}
                    </span>
                </div>

                {actionError && (
                    <div className="auth-error" role="alert">
                        {actionError}
                    </div>
                )}

                <div className="task-list">
                    {isLoading ? (
                        <p className="day-empty">Đang tải lịch trình...</p>
                    ) : isError ? (
                        <div className="week-error-state" role="alert">
                            Không thể tải lịch trình. Vui lòng thử lại sau.
                        </div>
                    ) : filteredSchedules.length === 0 ? (
                        <p className="day-empty">
                            {totalCount === 0
                                ? "Không có công việc nào trong ngày này"
                                : "Không có công việc nào khớp bộ lọc"}
                        </p>
                    ) : (
                        filteredSchedules.map((item) => {
                            const priorityClass = `priority-${item.priority.toLowerCase()}`;
                            const isDone = item.status === "DONE";
                            const categoryColor = item.category?.color ?? "#3b82f6";

                            return (
                                <label
                                    key={item.id}
                                    className={`task-card ${priorityClass}`}
                                    style={
                                        item.category?.color
                                            ? { borderLeftColor: item.category.color }
                                            : undefined
                                    }
                                >
                                    <input
                                        type="checkbox"
                                        checked={isDone}
                                        onChange={() => handleToggleStatus(item)}
                                    />
                                    <span className="custom-checkbox"></span>
                                    <div className="task-time">
                                        {item.startTime} - {item.endTime}
                                    </div>
                                    <div className="task-body">
                                        <h3>{item.title}</h3>
                                        <div className="task-meta">
                                            {item.category && (
                                                <>
                                                    <span
                                                        className="tag"
                                                        style={{
                                                            backgroundColor: `${categoryColor}24`,
                                                            borderColor: `${categoryColor}40`,
                                                            color: categoryColor,
                                                        }}
                                                    >
                                                        {item.category.name}
                                                    </span>
                                                    <span className="meta-dot">•</span>
                                                </>
                                            )}
                                            <span
                                                className={`priority-text${item.priority === "HIGH" ? " high" : ""}`}
                                            >
                                                {PRIORITY_LABELS[item.priority]}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="task-actions">
                                        <button
                                            type="button"
                                            className="icon-btn"
                                            data-tooltip="Sửa"
                                            aria-label={`Sửa ${item.title}`}
                                            onClick={(e) => handleStartEdit(e, item)}
                                        >
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                            </svg>
                                        </button>
                                        <button
                                            type="button"
                                            className="icon-btn danger"
                                            data-tooltip="Xóa"
                                            aria-label={`Xóa ${item.title}`}
                                            disabled={deleteMutation.isPending}
                                            onClick={(e) => handleDelete(e, item.id)}
                                        >
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                                                <line x1="18" y1="6" x2="6" y2="18" />
                                                <line x1="6" y1="6" x2="18" y2="18" />
                                            </svg>
                                        </button>
                                    </div>
                                </label>
                            );
                        })
                    )}
                </div>
            </section>

            {/* Cột phải: Tiến độ và thêm / sửa lịch trình */}
            <aside className="side-column">
                <div className="panel">
                    <div className="panel-header">
                        <h2>Tiến độ trong ngày</h2>
                        <span className="percent">{progressPercent}%</span>
                    </div>

                    <div className="progress-track">
                        <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
                    </div>

                    <div className="stats-mini-grid">
                        <div className="stat-mini">
                            <strong>{doneCount}</strong>
                            <span>Hoàn thành</span>
                        </div>
                        <div className="stat-mini">
                            <strong>{remainingCount}</strong>
                            <span>Còn lại</span>
                        </div>
                        <div className="stat-mini">
                            <strong>{totalHoursLabel}</strong>
                            <span>Tổng giờ</span>
                        </div>
                    </div>
                </div>

                <form className="panel" onSubmit={handleSubmit} noValidate>
                    <div className="panel-header">
                        <h2>{editingTask ? "Chỉnh sửa lịch trình" : "Thêm lịch trình mới"}</h2>
                        {editingTask && (
                            <button type="button" className="btn-outline" onClick={resetForm}>
                                Hủy
                            </button>
                        )}
                    </div>

                    {formError && (
                        <div className="auth-error" role="alert">
                            {formError}
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="task-title">Tên công việc</label>
                        <input
                            id="task-title"
                            type="text"
                            value={title}
                            onChange={(e) => {
                                setTitle(e.target.value);
                                if (formError) setFormError("");
                            }}
                            placeholder="VD: Hoàn thiện giao diện React..."
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="task-start">Bắt đầu</label>
                            <input
                                id="task-start"
                                type="time"
                                value={startTime}
                                onChange={(e) => setStartTime(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="task-end">Kết thúc</label>
                            <input
                                id="task-end"
                                type="time"
                                value={endTime}
                                onChange={(e) => setEndTime(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="task-cat">Danh mục</label>
                            <select
                                id="task-cat"
                                value={categoryId}
                                onChange={(e) => setCategoryId(e.target.value)}
                            >
                                <option value="">Không chọn</option>
                                {categories.map((cat) => (
                                    <option key={cat.id} value={cat.id}>
                                        {cat.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="task-prio">Độ ưu tiên</label>
                            <select
                                id="task-prio"
                                value={priority}
                                onChange={(e) =>
                                    setPriority(e.target.value as ScheduleItem["priority"])
                                }
                            >
                                <option value="HIGH">Cao</option>
                                <option value="MEDIUM">Trung bình</option>
                                <option value="LOW">Thấp</option>
                            </select>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn-primary"
                        disabled={isSubmitting}
                        style={{ cursor: isSubmitting ? "not-allowed" : "pointer" }}
                    >
                        {isSubmitting
                            ? "Đang lưu..."
                            : editingTask
                              ? "Lưu thay đổi"
                              : "+ Thêm vào lịch"}
                    </button>
                </form>
            </aside>
        </div>
    );
}