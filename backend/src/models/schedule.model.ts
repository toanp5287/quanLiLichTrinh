import { prisma } from '../config/prisma.js'
import type { Priority, TaskStatus } from '../generated/prisma/enums.js'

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

export const getAllModel = async () => {
    return prisma.schedule.findMany()
}

export const getDetail = async (id: string, date: Date, isWeek: boolean) => {
    const start = new Date(date);
    const end = new Date(date);
    start.setUTCHours(0, 0, 0, 0)
    end.setUTCHours(23, 59, 59, 999)

    if (isWeek) {
        const day = date.getUTCDay()
        const diffToMonday = day === 0 ? -6 : 1 - day
        start.setUTCDate(date.getUTCDate() + diffToMonday)
        end.setUTCDate(start.getUTCDate() + 6)
    }
    return prisma.schedule.findMany({
        where: {
            userId: id,
            date: {
                gte: start,
                lte: end
            }
        },
        include: { category: true },
        orderBy: [
            { date: "asc" },
            { startTime: "asc" }
        ]
    })
}

export const createScheduleModel = async (data: CreateScheduleInput) => {
    return prisma.schedule.create({
        data,
        include: { category: true },
    });
}

export const findScheduleByIdAndUser = async (id: string, userId: string) => {
    return prisma.schedule.findFirst({
        where: { id, userId },
    });
}

export const updateScheduleModel = async (id: string, data: UpdateScheduleInput) => {
    return prisma.schedule.update({
        where: { id },
        data,
        include: { category: true },
    });
}

export const deleteScheduleModel = async (id: string, userId: string) => {
    return prisma.schedule.deleteMany({
        where: { id, userId },
    });
}

export const getSchedulesInRange = async (userId: string, start: Date, end: Date) => {
    return prisma.schedule.findMany({
        where: {
            userId,
            date: {
                gte: start,
                lte: end,
            },
        },
        include: { category: true },
        orderBy: [
            { date: "asc" },
            { startTime: "asc" },
        ],
    });
}