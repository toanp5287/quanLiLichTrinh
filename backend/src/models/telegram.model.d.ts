export declare function getBotUsername(): Promise<string | null>;
export declare function sendTelegramMessage(chatId: string, text: string): Promise<{
    ok: boolean;
    description?: string;
}>;
interface TelegramUpdate {
    update_id: number;
    message?: {
        text?: string;
        chat?: {
            id: number;
        };
    };
}
export declare function handleTelegramUpdate(update: TelegramUpdate): Promise<void>;
export declare function startTelegramPolling(): Promise<void>;
export {};
//# sourceMappingURL=telegram.model.d.ts.map