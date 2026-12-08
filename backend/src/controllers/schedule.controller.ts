import { getAllModel, getDetail } from "../models/schedule.model.js";
import type { Request, Response } from "express"

export const getAllController = async (req: Request, res: Response) => {
    try {
        const data = await getAllModel()
        return res.status(200).json({
            success: true,
            data: data,
        });
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
        });
    }
}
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

