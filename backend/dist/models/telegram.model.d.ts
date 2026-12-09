export declare function getBotUsername(): Promise<string | null>;
export declare function sendTelegramMessage(chatId: string, text: string): Promise<{
    ok: boolean;
    description?: string;
}>;
export type SupportedTelegramLang = "vi" | "en" | "ja" | "ko" | "zh";
export declare function normalizeTelegramLang(raw?: string | null): SupportedTelegramLang;
interface TelegramBotMessages {
    welcome: string;
    invalidToken: string;
    linkSuccess: (fullName: string) => string;
    reminder: (params: {
        title: string;
        timeRange: string;
        minutesLeft: number;
    }) => string;
}
export declare function getTelegramMessages(lang?: string | null): TelegramBotMessages;
interface TelegramUpdate {
    update_id: number;
    message?: {
        text?: string;
        chat?: {
            id: number;
        };
        from?: {
            language_code?: string;
        };
    };
}
export declare function handleTelegramUpdate(update: TelegramUpdate): Promise<void>;
export declare function startTelegramPolling(): Promise<void>;
export {};
//# sourceMappingURL=telegram.model.d.ts.map