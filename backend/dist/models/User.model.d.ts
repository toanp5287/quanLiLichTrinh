export declare const getAllModel: () => Promise<{
    id: string;
    email: string;
    password: string;
    fullName: string;
    language: string;
    createdAt: Date;
    refreshToken: string | null;
    telegramChatId: string | null;
    telegramLinkToken: string | null;
    telegramLinkExpires: Date | null;
}[]>;
export declare const singUpModel: (email: string, password: string, fullName: string) => Promise<{
    createdAt: Date;
    email: string;
    fullName: string;
    id: string;
    language: string;
}>;
export declare const find: (email: string) => Promise<{
    id: string;
    email: string;
    password: string;
    fullName: string;
    language: string;
    createdAt: Date;
    refreshToken: string | null;
    telegramChatId: string | null;
    telegramLinkToken: string | null;
    telegramLinkExpires: Date | null;
} | null>;
export declare const updateRefreshToken: (userId: string, refreshToken: string | null) => Promise<{
    id: string;
    email: string;
    password: string;
    fullName: string;
    language: string;
    createdAt: Date;
    refreshToken: string | null;
    telegramChatId: string | null;
    telegramLinkToken: string | null;
    telegramLinkExpires: Date | null;
}>;
export declare const findUserByRefreshToken: (token: string) => Promise<{
    id: string;
    email: string;
    password: string;
    fullName: string;
    language: string;
    createdAt: Date;
    refreshToken: string | null;
    telegramChatId: string | null;
    telegramLinkToken: string | null;
    telegramLinkExpires: Date | null;
} | null>;
export declare const revokeRefreshToken: (hashedToken: string) => Promise<import("../generated/prisma/internal/prismaNamespace.js").BatchPayload>;
export declare const editUserModel: (id: string, fullName: string, email: string) => Promise<{
    id: string;
    email: string;
    password: string;
    fullName: string;
    language: string;
    createdAt: Date;
    refreshToken: string | null;
    telegramChatId: string | null;
    telegramLinkToken: string | null;
    telegramLinkExpires: Date | null;
}>;
export declare const updateUserLanguageModel: (id: string, language: string) => Promise<{
    email: string;
    fullName: string;
    id: string;
    language: string;
}>;
//# sourceMappingURL=User.model.d.ts.map