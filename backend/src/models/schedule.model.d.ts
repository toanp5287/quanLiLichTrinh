import type { Priority, TaskStatus } from '../generated/prisma/enums.js';
export interface CreateScheduleInput {
    userId: string;
    title: string;
    description?: string | null;
    date: Date;
    startTime: string;
    endTime: string;
    durationMin: number;
    priority?: Priority;
    status?: TaskStatus;
    categoryId?: string | null;
}
export interface UpdateScheduleInput {
    title?: string;
    description?: string | null;
    date?: Date;
    startTime?: string;
    endTime?: string;
    durationMin?: number;
    priority?: Priority;
    status?: TaskStatus;
    categoryId?: string | null;
}
export declare const getAllModel: () => Promise<{
    id: string;
    title: string;
    description: string | null;
    date: Date;
    startTime: string;
    endTime: string;
    durationMin: number;
    status: TaskStatus;
    priority: Priority;
    isRecurring: boolean;
    userId: string;
    categoryId: string | null;
    createdAt: Date;
    updatedAt: Date;
    remindBeforeMin: number;
    isReminded: boolean;
}[]>;
export declare const getDetail: (id: string, date: Date, isWeek: boolean) => Promise<({
    category: {
        id: string;
        name: string;
        color: string;
        icon: string | null;
        userId: string;
        createdAt: Date;
    } | null;
} & {
    id: string;
    title: string;
    description: string | null;
    date: Date;
    startTime: string;
    endTime: string;
    durationMin: number;
    status: TaskStatus;
    priority: Priority;
    isRecurring: boolean;
    userId: string;
    categoryId: string | null;
    createdAt: Date;
    updatedAt: Date;
    remindBeforeMin: number;
    isReminded: boolean;
})[]>;
export declare const createScheduleModel: (data: CreateScheduleInput) => Promise<{
    category: {
        id: string;
        name: string;
        color: string;
        icon: string | null;
        userId: string;
        createdAt: Date;
    } | null;
} & {
    id: string;
    title: string;
    description: string | null;
    date: Date;
    startTime: string;
    endTime: string;
    durationMin: number;
    status: TaskStatus;
    priority: Priority;
    isRecurring: boolean;
    userId: string;
    categoryId: string | null;
    createdAt: Date;
    updatedAt: Date;
    remindBeforeMin: number;
    isReminded: boolean;
}>;
export declare const findScheduleByIdAndUser: (id: string, userId: string) => Promise<{
    id: string;
    title: string;
    description: string | null;
    date: Date;
    startTime: string;
    endTime: string;
    durationMin: number;
    status: TaskStatus;
    priority: Priority;
    isRecurring: boolean;
    userId: string;
    categoryId: string | null;
    createdAt: Date;
    updatedAt: Date;
    remindBeforeMin: number;
    isReminded: boolean;
} | null>;
export declare const updateScheduleModel: (id: string, data: UpdateScheduleInput) => Promise<{
    category: {
        id: string;
        name: string;
        color: string;
        icon: string | null;
        userId: string;
        createdAt: Date;
    } | null;
} & {
    id: string;
    title: string;
    description: string | null;
    date: Date;
    startTime: string;
    endTime: string;
    durationMin: number;
    status: TaskStatus;
    priority: Priority;
    isRecurring: boolean;
    userId: string;
    categoryId: string | null;
    createdAt: Date;
    updatedAt: Date;
    remindBeforeMin: number;
    isReminded: boolean;
}>;
export declare const deleteScheduleModel: (id: string, userId: string) => Promise<import("../generated/prisma/internal/prismaNamespace.js").BatchPayload>;
export declare const getSchedulesInRange: (userId: string, start: Date, end: Date) => Promise<({
    category: {
        id: string;
        name: string;
        color: string;
        icon: string | null;
        userId: string;
        createdAt: Date;
    } | null;
} & {
    id: string;
    title: string;
    description: string | null;
    date: Date;
    startTime: string;
    endTime: string;
    durationMin: number;
    status: TaskStatus;
    priority: Priority;
    isRecurring: boolean;
    userId: string;
    categoryId: string | null;
    createdAt: Date;
    updatedAt: Date;
    remindBeforeMin: number;
    isReminded: boolean;
})[]>;
//# sourceMappingURL=schedule.model.d.ts.map