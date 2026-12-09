import { prisma } from "../config/prisma.js";
import { getTelegramMessages, sendTelegramMessage } from "./telegram.model.js";
let isRunning = false;
// Chuẩn hóa "8:30" -> "08:30" rồi ghép múi giờ Việt Nam (+07:00)
function buildStartDateTime(date, startTime) {
    const datePart = date.toISOString().slice(0, 10);
    const [h = "00", m = "00"] = startTime.split(":");
    const normalizedTime = `${h.padStart(2, "0")}:${m.padStart(2, "0")}`;
    return new Date(`${datePart}T${normalizedTime}:00+07:00`);
}
export async function runReminderCheck() {
    if (isRunning) {
        return { skipped: true, checked: 0, sent: 0 };
    }
    isRunning = true;
    let checked = 0;
    let sent = 0;
    try {
        const now = new Date();
        // Lấy rộng +-1 ngày để không bao giờ sót lịch lúc giao ngày giữa UTC và +07:00
        const rangeStart = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        const rangeEnd = new Date(now.getTime() + 24 * 60 * 60 * 1000);
        const pendingTasks = await prisma.schedule.findMany({
            where: {
                status: "TODO",
                isReminded: false,
                date: { gte: rangeStart, lte: rangeEnd },
                user: { telegramChatId: { not: null } },
            },
            include: {
                user: { select: { fullName: true, telegramChatId: true, language: true } },
            },
        });
        checked = pendingTasks.length;
        for (const task of pendingTasks) {
            const chatId = task.user.telegramChatId;
            if (!chatId || !task.startTime)
                continue;
            const startAt = buildStartDateTime(task.date, task.startTime);
            const diffMin = (startAt.getTime() - now.getTime()) / 60000;
            if (diffMin >= 0 && diffMin <= task.remindBeforeMin) {
                try {
                    const minutesLeft = Math.max(1, Math.ceil(diffMin));
                    const timeRange = `${task.startTime}${task.endTime ? ` – ${task.endTime}` : ""}`;
                    const msg = getTelegramMessages(task.user.language).reminder({
                        title: task.title,
                        timeRange,
                        minutesLeft,
                    });
                    await sendTelegramMessage(chatId, msg);
                    await prisma.schedule.update({
                        where: { id: task.id },
                        data: { isReminded: true },
                    });
                    sent++;
                }
                catch (err) {
                    console.error(`[Reminder] Gửi lỗi ở task ${task.id}:`, err);
                }
            }
        }
        return { skipped: false, checked, sent };
    }
    finally {
        isRunning = false;
    }
}
//# sourceMappingURL=reminder.model.js.map