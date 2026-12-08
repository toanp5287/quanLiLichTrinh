import { prisma } from "../config/prisma.js";

const BOT_USERNAME_REGEX = /^[a-zA-Z0-9_]{5,}$/;
let cachedBotUsername: string | null = null;

const getBotApi = () => {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    if (!token) throw new Error("Thiếu TELEGRAM_BOT_TOKEN trong .env");
    return `https://api.telegram.org/bot${token}`;
};

const normalizeBotUsername = (raw?: string | null): string | null => {
    if (!raw) return null;
    const cleaned = raw
        .trim()
        .replace(/^https?:\/\/t\.me\//i, "")
        .replace(/^@/, "");
    return BOT_USERNAME_REGEX.test(cleaned) ? cleaned : null;
};

export async function getBotUsername(): Promise<string | null> {
    if (cachedBotUsername) {
        return cachedBotUsername;
    }

    try {
        const res = await fetch(`${getBotApi()}/getMe`);
        const data = (await res.json()) as {
            ok: boolean;
            result?: { username?: string };
            description?: string;
        };

        if (res.ok && data.ok) {
            const fromApi = normalizeBotUsername(data.result?.username);
            if (fromApi) {
                cachedBotUsername = fromApi;
                return cachedBotUsername;
            }
        } else {
            console.error("[Telegram] getMe trả lỗi:", data.description || res.statusText);
        }
    } catch (error) {
        console.error("[Telegram] Lỗi gọi getMe:", error);
    }

    const fromEnv = normalizeBotUsername(process.env.TELEGRAM_BOT_USERNAME);
    if (fromEnv) {
        cachedBotUsername = fromEnv;
        return cachedBotUsername;
    }

    return null;
}

export async function sendTelegramMessage(chatId: string, text: string) {
    const res = await fetch(`${getBotApi()}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            chat_id: chatId,
            text,
            parse_mode: "HTML",
        }),
    });

    const data = (await res.json()) as { ok: boolean; description?: string };
    if (!res.ok || !data.ok) {
        throw new Error(`Telegram API error: ${data.description || res.statusText}`);
    }
    return data;
}

interface TelegramUpdate {
    update_id: number;
    message?: {
        text?: string;
        chat?: { id: number };
    };
}

// Hàm lõi dùng chung cho cả Polling (Local) và Webhook (Production)
export async function handleTelegramUpdate(update: TelegramUpdate) {
    const text = update.message?.text?.trim();
    const chatId = update.message?.chat?.id ? String(update.message.chat.id) : null;

    if (!text || !chatId) return;

    if (text === "/start") {
        await sendTelegramMessage(
            chatId,
            "👋 Chào bạn! Hãy bấm nút <b>Liên kết Telegram</b> trên web để kích hoạt nhắc lịch tự động nhé."
        );
        return;
    }

    if (!text.startsWith("/start ")) return;

    const token = text.slice("/start ".length).trim();
    if (!token) return;

    const user = await prisma.user.findFirst({
        where: {
            telegramLinkToken: token,
            telegramLinkExpires: { gt: new Date() },
        },
    });

    if (!user) {
        await sendTelegramMessage(
            chatId,
            "❌ Mã liên kết không hợp lệ hoặc đã hết hạn. Vui lòng tạo lại liên kết mới trên web."
        );
        return;
    }

    // Nếu chatId này từng gắn với tài khoản khác thì gỡ trước để tránh lỗi unique
    await prisma.user.updateMany({
        where: { telegramChatId: chatId, NOT: { id: user.id } },
        data: { telegramChatId: null },
    });

    await prisma.user.update({
        where: { id: user.id },
        data: {
            telegramChatId: chatId,
            telegramLinkToken: null,
            telegramLinkExpires: null,
        },
    });

    await sendTelegramMessage(
        chatId,
        `✅ Liên kết thành công với tài khoản <b>${user.fullName}</b>!\nBot sẽ tự động nhắn tin nhắc bạn trước khi các lịch trình bắt đầu.`
    );
}

// Chỉ chạy khi TELEGRAM_MODE=polling (Local)
export async function startTelegramPolling() {
    const api = getBotApi();

    try {
        await fetch(`${api}/deleteWebhook`, { method: "POST" });
    } catch (err) {
        console.error("[Telegram] Không xóa được webhook cũ:", err);
    }

    let offset = 0;

    const poll = async () => {
        try {
            const res = await fetch(`${api}/getUpdates?offset=${offset}&timeout=25`);
            const data = (await res.json()) as { ok: boolean; result?: TelegramUpdate[] };

            if (data.ok && Array.isArray(data.result)) {
                for (const update of data.result) {
                    offset = update.update_id + 1;
                    await handleTelegramUpdate(update);
                }
            }
        } catch (err) {
            console.error("[Telegram Polling] Lỗi:", err);
            await new Promise((r) => setTimeout(r, 3000));
        }

        setImmediate(poll);
    };

    poll();
    console.log("Telegram Bot đang chạy chế độ POLLING (Local)");
}