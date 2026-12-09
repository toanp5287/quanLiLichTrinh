import { z } from "zod";
export declare const registerSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
    fullName: z.ZodString;
}, z.core.$strip>;
export declare const loginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
    confirmPassword: z.ZodString;
}, z.core.$strip>;
export declare const categorySchema: z.ZodObject<{
    name: z.ZodString;
    color: z.ZodString;
    icon: z.ZodString;
}, z.core.$strip>;
export declare const createScheduleSchema: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    date: z.ZodString;
    startTime: z.ZodString;
    endTime: z.ZodString;
    priority: z.ZodOptional<z.ZodEnum<{
        HIGH: "HIGH";
        LOW: "LOW";
        MEDIUM: "MEDIUM";
    }>>;
    status: z.ZodOptional<z.ZodEnum<{
        DONE: "DONE";
        IN_PROGRESS: "IN_PROGRESS";
        MISSED: "MISSED";
        TODO: "TODO";
    }>>;
    categoryId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, z.core.$strip>;
export declare const updateScheduleSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    date: z.ZodOptional<z.ZodString>;
    startTime: z.ZodOptional<z.ZodString>;
    endTime: z.ZodOptional<z.ZodString>;
    priority: z.ZodOptional<z.ZodEnum<{
        HIGH: "HIGH";
        LOW: "LOW";
        MEDIUM: "MEDIUM";
    }>>;
    status: z.ZodOptional<z.ZodEnum<{
        DONE: "DONE";
        IN_PROGRESS: "IN_PROGRESS";
        MISSED: "MISSED";
        TODO: "TODO";
    }>>;
    categoryId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, z.core.$strip>;
export declare const validateEditUser: z.ZodObject<{
    email: z.ZodString;
    fullName: z.ZodString;
}, z.core.$strip>;
export declare const validateUpdateLanguage: z.ZodObject<{
    language: z.ZodEnum<{
        en: "en";
        ja: "ja";
        ko: "ko";
        vi: "vi";
        zh: "zh";
    }>;
}, z.core.$strip>;
//# sourceMappingURL=user.validate.d.ts.map