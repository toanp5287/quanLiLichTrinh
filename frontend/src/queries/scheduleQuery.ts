import { queryOptions } from "@tanstack/react-query";
import axiosClient from "../api/axiosClient";

export const weekScheduleQuery = (apiDate: string) =>
    queryOptions({
        queryKey: ["schedules", "week", apiDate],
        queryFn: async () => {
            const res = await axiosClient.get(`/api/schedule/${apiDate}`, {
                params: { type: "week" },
            });
            return res.data.data;
        },
        staleTime: 5 * 60 * 1000,
    });