import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { prisma } from './config/prisma.js';
import router from './router/index.js';
import cookieParser from 'cookie-parser';
import { startTelegramPolling } from './models/telegram.model.js';
import { runReminderCheck } from './models/reminder.model.js';
const app = express();
const port = process.env.PORT || 5000;
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
}));
app.use('/api', router);
app.listen(port, async () => {
    try {
        await prisma.$connect();
        console.log('Đã kết nối PostgreSQL thành công!');
    }
    catch (error) {
        console.error('Kết nối PostgreSQL thất bại:', error);
    }
    console.log(`Server đang chạy tại http://localhost:${port}`);
    if (process.env.TELEGRAM_MODE === "polling" && process.env.TELEGRAM_BOT_TOKEN) {
        startTelegramPolling();
    }
    if (process.env.ENABLE_LOCAL_CRON === "true") {
        setInterval(() => {
            runReminderCheck().catch((err) => console.error("[Local Cron]", err));
        }, 60 * 1000);
        console.log("Đã bật bộ quét nhắc lịch Local (mỗi 60 giây)");
    }
});
//# sourceMappingURL=index.js.map