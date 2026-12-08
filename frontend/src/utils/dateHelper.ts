import { startOfWeek, endOfWeek, getISOWeek, format, eachDayOfInterval } from 'date-fns'



export const getWeekInfo = (date: Date = new Date()) => {


    const monday = startOfWeek(date, { weekStartsOn: 1 })
    const sunday = endOfWeek(date, { weekStartsOn: 1 });
    const weekNumber = getISOWeek(date)
    const days = eachDayOfInterval({ start: monday, end: sunday });
    return {
        weekNumber,
        monday,
        sunday,
        days,
        apiDate: format(monday, "yyyy-MM-dd"),
        label: `Tuần ${weekNumber} • ${format(monday, "dd/MM")} – ${format(sunday, "dd/MM/yyyy")}`,
    };
}