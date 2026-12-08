import { queryOptions } from "@tanstack/react-query";
import axiosClient from "../api/axiosClient";

export interface ScheduleCategory {
    id: string;
    name: string;
    color: string;
    icon?: string | null;
}

export interface ScheduleItem {
    id: string;
    title: string;
    description?: string | null;
    date: string;
    startTime: string;
    endTime: string;
    durationMin: number;
    status: "TODO" | "IN_PROGRESS" | "DONE" | "MISSED";
    priority: "LOW" | "MEDIUM" | "HIGH";
    category?: ScheduleCategory | null;
}

export const weekScheduleQuery = (apiDate: string) =>
    queryOptions({
        queryKey: ["schedules", "week", apiDate] as const,
        queryFn: async (): Promise<ScheduleItem[]> => {
            const res = await axiosClient.get(`/api/schedule/${apiDate}`, {
                params: { type: "week" },
            });
            return res.data.data;
        },
        staleTime: 5 * 60 * 1000,
    });

export const dayScheduleQuery = (apiDate: string) =>
    queryOptions({
        queryKey: ["schedules", "day", apiDate] as const,
        queryFn: async (): Promise<ScheduleItem[]> => {
            const res = await axiosClient.get(`/api/schedule/${apiDate}`);
            return res.data.data;
        },
        staleTime: 5 * 60 * 1000,
    });