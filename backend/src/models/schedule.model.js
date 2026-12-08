import { prisma } from '../config/prisma.js';
export const getAllModel = async () => {
    return prisma.schedule.findMany();
};
export const getDetail = async (id, date, isWeek) => {
    const start = new Date(date);
    const end = new Date(date);
    start.setUTCHours(0, 0, 0, 0);
    end.setUTCHours(23, 59, 59, 999);
    if (isWeek) {
        const day = date.getUTCDay();
        const diffToMonday = day === 0 ? -6 : 1 - day;
        start.setUTCDate(date.getUTCDate() + diffToMonday);
        end.setUTCDate(start.getUTCDate() + 6);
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
    });
};
export const createScheduleModel = async (data) => {
    return prisma.schedule.create({
        data,
        include: { category: true },
    });
};
export const findScheduleByIdAndUser = async (id, userId) => {
    return prisma.schedule.findFirst({
        where: { id, userId },
    });
};
export const updateScheduleModel = async (id, data) => {
    return prisma.schedule.update({
        where: { id },
        data,
        include: { category: true },
    });
};
export const deleteScheduleModel = async (id, userId) => {
    return prisma.schedule.deleteMany({
        where: { id, userId },
    });
};
export const getSchedulesInRange = async (userId, start, end) => {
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
};
//# sourceMappingURL=schedule.model.js.map