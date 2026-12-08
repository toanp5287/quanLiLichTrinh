import WeeklySchedule from '../component/WeeklySchedule'
import { startOfWeek, endOfWeek, getISOWeek, format, addWeeks, subWeeks } from "date-fns";
import BtnWeek from '../component/BtnWeek'
import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { weekScheduleQuery } from '../queries/scheduleQuery';

export default function Week() {
  const queryClient = useQueryClient();
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());
  const monday = startOfWeek(selectedDate, { weekStartsOn: 1 });
  const sunday = endOfWeek(selectedDate, { weekStartsOn: 1 });
  const weekLabel = `Tuần ${getISOWeek(selectedDate)} • ${format(monday, "dd/MM")} – ${format(sunday, "dd/MM/yyyy")}`;
  const prefetchWeek = (targetMonday: Date) => {
    const apiDate = format(targetMonday, "yyyy-MM-dd")
    queryClient.prefetchQuery(weekScheduleQuery(apiDate))
  }
  return (
    <div className="page-view page-week">
      <header className="topbar">
        <div className="page-title">
          <h1>Lịch trình theo tuần</h1>
          <p>{weekLabel}</p>
        </div>
        <BtnWeek
          onPrev={() => setSelectedDate((prev) => subWeeks(prev, 1))}
          onToday={() => setSelectedDate(new Date())}
          onNext={() => setSelectedDate((prev) => addWeeks(prev, 1))}
          onHoverPrev={() => prefetchWeek(subWeeks(monday, 1))}
          onHoverNext={() => prefetchWeek(addWeeks(monday, 1))}
        />
      </header>

      <WeeklySchedule monday={monday} sunday={sunday} />
    </div>
  );
}


