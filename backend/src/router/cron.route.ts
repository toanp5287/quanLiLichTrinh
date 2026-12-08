import { Router } from "express";
import type { Request, Response } from "express";
import { runReminderCheck } from "../models/reminder.model.js";

const cronRouter = Router();

cronRouter.post("/reminders", async (req: Request, res: Response) => {
    const secret = req.headers["x-cron-secret"];

    if (!process.env.CRON_SECRET || secret !== process.env.CRON_SECRET) {
        return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    try {
        const result = await runReminderCheck();
        return res.status(200).json({ success: true, ...result });
    } catch (error) {
        console.error("[Cron] Lỗi chạy nhắc lịch:", error);
        return res.status(500).json({ success: false, message: "Lỗi server" });
    }
});

export default cronRouter;