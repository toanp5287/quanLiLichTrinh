import crypto from "crypto";
import { Router } from "express";
import type { Request, Response } from "express";
import { prisma } from "../config/prisma.js";
import { veryToken } from "../middlewares/auth.middleware.js";
import { getBotUsername, handleTelegramUpdate } from "../models/telegram.model.js";

const telegramRouter = Router();

// 0. Kiểm tra trạng thái liên kết Telegram
telegramRouter.get("/status", veryToken, async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ success: false, message: "Chưa đăng nhập" });
        }

        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { telegramChatId: true },
        });

        return res.status(200).json({
            success: true,
            data: { connected: Boolean(user?.telegramChatId) },
        });
    } catch (error) {
        console.error("[Telegram] Lỗi kiểm tra trạng thái:", error);
        return res.status(500).json({ success: false, message: "Lỗi server" });
    }
});

// 1. Tạo link liên kết 1 chạm cho React gọi
telegramRouter.post("/link-url", veryToken, async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ success: false, message: "Chưa đăng nhập" });
        }

        const botUsername = await getBotUsername();
        if (!botUsername) {
            return res.status(500).json({
                success: false,
                message:
                    "Không lấy được username Telegram Bot hợp lệ. Vui lòng kiểm tra TELEGRAM_BOT_TOKEN hoặc TELEGRAM_BOT_USERNAME.",
            });
        }

        const token = crypto.randomBytes(16).toString("hex");
        const expires = new Date(Date.now() + 10 * 60 * 1000); // Hết hạn sau 10 phút

        await prisma.user.update({
            where: { id: userId },
            data: {
                telegramLinkToken: token,
                telegramLinkExpires: expires,
            },
        });

        const url = `https://t.me/${botUsername}?start=${token}`;
        console.log("[Telegram] Link liên kết:", url);

        return res.status(200).json({ success: true, data: { url } });
    } catch (error) {
        console.error("[Telegram] Lỗi tạo link:", error);
        return res.status(500).json({ success: false, message: "Lỗi server" });
    }
});

// 2. Hủy liên kết Telegram
telegramRouter.delete("/unlink", veryToken, async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ success: false, message: "Chưa đăng nhập" });
        }

        await prisma.user.update({
            where: { id: userId },
            data: {
                telegramChatId: null,
                telegramLinkToken: null,
                telegramLinkExpires: null,
            },
        });

        return res.status(200).json({ success: true, message: "Đã hủy liên kết Telegram" });
    } catch (error) {
        console.error("[Telegram] Lỗi hủy liên kết:", error);
        return res.status(500).json({ success: false, message: "Lỗi server" });
    }
});

// 3. Webhook cho Telegram gọi khi deploy (KHÔNG gắn veryToken)
telegramRouter.post("/webhook", async (req: Request, res: Response) => {
    res.sendStatus(200);
    try {
        await handleTelegramUpdate(req.body);
    } catch (error) {
        console.error("[Telegram Webhook] Lỗi xử lý:", error);
    }
});

export default telegramRouter;