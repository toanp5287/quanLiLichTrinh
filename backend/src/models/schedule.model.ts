import { prisma } from '../config/prisma.js'

export const getAllModel = async () => {

    return prisma.schedule.findMany()
}

export const getDetail = async (id: string, date: Date, isWeek: boolean) => {

    const start = new Date(date);
    const end = new Date(date);
    start.setUTCHours(0, 0, 0, 0)
    end.setUTCHours(23, 59, 99, 999)

    if (isWeek) {
        const day = date.getUTCDay()

        const diffToMonday = day === 0 ? -6 : 1 - day

        start.setUTCDate(date.getUTCDate() + diffToMonday)
        end.setUTCDate(date.getUTCDate() + 6)
    }
    return prisma.schedule.findMany({
        where: {
            userId: id, date: {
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