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

export type SupportedTelegramLang = "vi" | "en" | "ja" | "ko" | "zh";

export function normalizeTelegramLang(raw?: string | null): SupportedTelegramLang {
    const code = raw?.trim().toLowerCase().split("-")[0];
    switch (code) {
        case "vi":
        case "en":
        case "ja":
        case "ko":
        case "zh":
            return code;
        default:
            return "en";
    }
}

interface TelegramBotMessages {
    welcome: string;
    invalidToken: string;
    linkSuccess: (fullName: string) => string;
    reminder: (params: { title: string; timeRange: string; minutesLeft: number }) => string;
}

const TELEGRAM_MESSAGES: Record<SupportedTelegramLang, TelegramBotMessages> = {
    vi: {
        welcome:
            "👋 Chào bạn! Hãy bấm nút <b>Liên kết Telegram</b> trên web để kích hoạt nhắc lịch tự động nhé.",
        invalidToken:
            "❌ Mã liên kết không hợp lệ hoặc đã hết hạn. Vui lòng tạo lại liên kết mới trên web.",
        linkSuccess: (fullName) =>
            `✅ Liên kết thành công với tài khoản <b>${fullName}</b>!\nBot sẽ tự động nhắn tin nhắc bạn trước khi các lịch trình bắt đầu.`,
        reminder: ({ title, timeRange, minutesLeft }) =>
            `⏰ <b>Nhắc lịch trình sắp diễn ra</b>\n` +
            `• Công việc: <b>${title}</b>\n` +
            `• Thời gian: ${timeRange}\n` +
            `• Bắt đầu sau khoảng <b>${minutesLeft} phút</b>`,
    },
    en: {
        welcome:
            "👋 Hello! Please click the <b>Link Telegram</b> button on the web app to enable automatic schedule reminders.",
        invalidToken:
            "❌ The link code is invalid or has expired. Please generate a new link on the web app.",
        linkSuccess: (fullName) =>
            `✅ Successfully linked with account <b>${fullName}</b>!\nThe bot will automatically remind you before your scheduled tasks start.`,
        reminder: ({ title, timeRange, minutesLeft }) =>
            `⏰ <b>Upcoming Schedule Reminder</b>\n` +
            `• Task: <b>${title}</b>\n` +
            `• Time: ${timeRange}\n` +
            `• Starts in about <b>${minutesLeft} min</b>`,
    },
    ja: {
        welcome:
            "👋 こんにちは！自動リマインダーを有効にするには、Webアプリで<b>Telegramを連携</b>ボタンを押してください。",
        invalidToken:
            "❌ 連携コードが無効または期限切れです。Webアプリで新しいリンクを作成してください。",
        linkSuccess: (fullName) =>
            `✅ アカウント <b>${fullName}</b> との連携が完了しました！\n予定の開始前にボットが自動でリマインドします。`,
        reminder: ({ title, timeRange, minutesLeft }) =>
            `⏰ <b>まもなく予定が始まります</b>\n` +
            `• タスク: <b>${title}</b>\n` +
            `• 時間: ${timeRange}\n` +
            `• あと約 <b>${minutesLeft}分</b> で開始`,
    },
    ko: {
        welcome:
            "👋 안녕하세요! 자동 일정 알림을 활성화하려면 웹 앱에서 <b>Telegram 연동</b> 버튼을 눌러주세요.",
        invalidToken:
            "❌ 연동 코드가 유효하지 않거나 만료되었습니다. 웹 앱에서 새 링크를 생성해 주세요.",
        linkSuccess: (fullName) =>
            `✅ <b>${fullName}</b> 계정과 성공적으로 연동되었습니다!\n일정이 시작되기 전에 봇이 자동으로 알림을 보내드립니다.`,
        reminder: ({ title, timeRange, minutesLeft }) =>
            `⏰ <b>곧 시작되는 일정 알림</b>\n` +
            `• 할 일: <b>${title}</b>\n` +
            `• 시간: ${timeRange}\n` +
            `• 약 <b>${minutesLeft}분</b> 후 시작`,
    },
    zh: {
        welcome:
            "👋 你好！请在网页端点击<b>绑定 Telegram</b> 按钮以开启自动日程提醒。",
        invalidToken:
            "❌ 绑定链接无效或已过期，请在网页端重新生成新的绑定链接。",
        linkSuccess: (fullName) =>
            `✅ 已成功绑定账号 <b>${fullName}</b>！\n机器人将在日程开始前自动向你发送提醒。`,
        reminder: ({ title, timeRange, minutesLeft }) =>
            `⏰ <b>日程即将开始提醒</b>\n` +
            `• 任务: <b>${title}</b>\n` +
            `• 时间: ${timeRange}\n` +
            `• 约 <b>${minutesLeft} 分钟</b> 后开始`,
    },
};

export function getTelegramMessages(lang?: string | null): TelegramBotMessages {
    return TELEGRAM_MESSAGES[normalizeTelegramLang(lang)];
}

interface TelegramUpdate {
    update_id: number;
    message?: {
        text?: string;
        chat?: { id: number };
        from?: { language_code?: string };
    };
}

// Hàm lõi dùng chung cho cả Polling (Local) và Webhook (Production)
export async function handleTelegramUpdate(update: TelegramUpdate) {
    const text = update.message?.text?.trim();
    const chatId = update.message?.chat?.id ? String(update.message.chat.id) : null;

    if (!text || !chatId) return;

    const resolveChatLang = async (): Promise<SupportedTelegramLang> => {
        const linkedUser = await prisma.user.findUnique({
            where: { telegramChatId: chatId },
            select: { language: true },
        });
        if (linkedUser?.language) {
            return normalizeTelegramLang(linkedUser.language);
        }
        return normalizeTelegramLang(update.message?.from?.language_code);
    };

    if (text === "/start") {
        const lang = await resolveChatLang();
        await sendTelegramMessage(chatId, getTelegramMessages(lang).welcome);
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
        const lang = await resolveChatLang();
        await sendTelegramMessage(chatId, getTelegramMessages(lang).invalidToken);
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
        getTelegramMessages(user.language).linkSuccess(user.fullName)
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