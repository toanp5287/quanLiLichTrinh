import {
    createScheduleModel,
    deleteScheduleModel,
    findScheduleByIdAndUser,
    getAllModel,
    getDetail,
    getSchedulesInRange,
    updateScheduleModel,
} from "../models/schedule.model.js";
import type { Request, Response } from "express";

const calcDurationMin = (startTime: string, endTime: string): number => {
    const [sh = 0, sm = 0] = startTime.split(":").map(Number);
    const [eh = 0, em = 0] = endTime.split(":").map(Number);
    return eh * 60 + em - (sh * 60 + sm);
};

export const getAllController = async (req: Request, res: Response) => {
    try {
        const data = await getAllModel();
        return res.status(200).json({
            success: true,
            data,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Lỗi server",
        });
    }
};

export const getDetailDate = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Chưa xác thực người dùng",
            });
        }

        const dateParam = req.params.date;
        if (typeof dateParam !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dateParam)) {
            return res.status(400).json({
                success: false,
                message: "Thiếu hoặc sai định dạng ngày (YYYY-MM-DD)",
            });
        }

        const parsedDate = new Date(dateParam);
        if (isNaN(parsedDate.getTime())) {
            return res.status(400).json({
                success: false,
                message: "Ngày không hợp lệ",
            });
        }
        const isWeek = req.query.type === "week";

        const data = await getDetail(userId, parsedDate, isWeek);
        return res.status(200).json({
            success: true,
            data,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Lỗi server",
        });
    }
};

export const createScheduleController = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Chưa xác thực người dùng",
            });
        }

        const { title, description, date, startTime, endTime, priority, status, categoryId } =
            req.body;

        const durationMin = calcDurationMin(startTime, endTime);
        if (durationMin <= 0) {
            return res.status(400).json({
                success: false,
                message: "Giờ kết thúc phải sau giờ bắt đầu",
            });
        }

        const created = await createScheduleModel({
            userId,
            title,
            description: description ?? null,
            date: new Date(`${date}T00:00:00.000Z`),
            startTime,
            endTime,
            durationMin,
            priority: priority ?? "MEDIUM",
            status: status ?? "TODO",
            categoryId: categoryId || null,
        });

        return res.status(201).json({
            success: true,
            data: created,
            message: "Thêm lịch trình thành công",
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Lỗi server",
        });
    }
};

export const updateScheduleController = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Chưa xác thực người dùng",
            });
        }

        const id = req.params.id;
        if (typeof id !== "string" || !id) {
            return res.status(400).json({
                success: false,
                message: "Thiếu mã lịch trình",
            });
        }

        const existing = await findScheduleByIdAndUser(id, userId);
        if (!existing) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy lịch trình",
            });
        }

        const { title, description, date, startTime, endTime, priority, status, categoryId } =
            req.body;

        const nextStart = startTime ?? existing.startTime;
        const nextEnd = endTime ?? existing.endTime;
        const durationMin = calcDurationMin(nextStart, nextEnd);
        if (durationMin <= 0) {
            return res.status(400).json({
                success: false,
                message: "Giờ kết thúc phải sau giờ bắt đầu",
            });
        }

        const updated = await updateScheduleModel(id, {
            ...(title !== undefined ? { title } : {}),
            ...(description !== undefined ? { description } : {}),
            ...(date !== undefined ? { date: new Date(`${date}T00:00:00.000Z`) } : {}),
            ...(startTime !== undefined ? { startTime } : {}),
            ...(endTime !== undefined ? { endTime } : {}),
            ...(startTime !== undefined || endTime !== undefined ? { durationMin } : {}),
            ...(priority !== undefined ? { priority } : {}),
            ...(status !== undefined ? { status } : {}),
            ...(categoryId !== undefined ? { categoryId: categoryId || null } : {}),
        });

        return res.status(200).json({
            success: true,
            data: updated,
            message: "Cập nhật lịch trình thành công",
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Lỗi server",
        });
    }
};

export const deleteScheduleController = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Chưa xác thực người dùng",
            });
        }

        const id = req.params.id;
        if (typeof id !== "string" || !id) {
            return res.status(400).json({
                success: false,
                message: "Thiếu mã lịch trình",
            });
        }

        const result = await deleteScheduleModel(id, userId);
        if (result.count === 0) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy lịch trình",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Xóa lịch trình thành công",
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Lỗi server",
        });
    }
};

export const getScheduleStatsController = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Chưa xác thực người dùng",
            });
        }

        const range = req.query.range === "month" ? "month" : "week";
        const now = new Date();
        const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 0, 0, 0, 0));
        const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 23, 59, 59, 999));

        if (range === "week") {
            const day = start.getUTCDay();
            const diffToMonday = day === 0 ? -6 : 1 - day;
            start.setUTCDate(start.getUTCDate() + diffToMonday);
            end.setTime(start.getTime());
            end.setUTCDate(start.getUTCDate() + 6);
            end.setUTCHours(23, 59, 59, 999);
        } else {
            start.setUTCDate(1);
            end.setUTCMonth(start.getUTCMonth() + 1, 0);
            end.setUTCHours(23, 59, 59, 999);
        }

        const items = await getSchedulesInRange(userId, start, end);

        return res.status(200).json({
            success: true,
            data: {
                range,
                startDate: start.toISOString().slice(0, 10),
                endDate: end.toISOString().slice(0, 10),
                items,
            },
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Lỗi server",
        });
    }
};

