import { useState, useMemo } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Calendar as BigCalendar, momentLocalizer, Views, View } from "react-big-calendar";
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "react-big-calendar/lib/addons/dragAndDrop/styles.css";
import "moment/locale/ru";
import { Button } from "@/components/ui/button";
import { Plus, Loader2 } from "lucide-react";
import NewBookingModal from "@/components/appointments/NewBookingModal";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import type { Appointment } from "@shared/schema";

moment.locale("ru");
const localizer = momentLocalizer(moment);

interface CalendarEvent {
  id: string;
  clientId: string;
  title: string;
  type: string;
  start: Date;
  end: Date;
  status: string;
  notes?: string | null;
  price?: number | null;
}

const DnDCalendar = withDragAndDrop<CalendarEvent>(BigCalendar);

const messages = {
  allDay: 'Весь день',
  previous: 'Назад',
  next: 'Вперед',
  today: 'Сегодня',
  month: 'Месяц',
  week: 'Неделя',
  day: 'День',
  agenda: 'Повестка',
  date: 'Дата',
  time: 'Время',
  event: 'Событие',
  noEventsInRange: 'Нет событий в этом диапазоне',
};

export default function CalendarPage() {
  const [isNewBookingOpen, setIsNewBookingOpen] = useState(false);
  const [view, setView] = useState<View>(Views.WEEK);
  const [date, setDate] = useState(new Date());
  const { toast } = useToast();

  const { data: appointments = [], isLoading } = useQuery<Appointment[]>({
    queryKey: ["/api/appointments"],
  });

  const events: CalendarEvent[] = useMemo(() => 
    appointments.map(apt => ({
      ...apt,
      start: new Date(apt.start),
      end: new Date(apt.end),
    })),
    [appointments]
  );

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<Appointment> }) => {
      await apiRequest("PATCH", `/api/appointments/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/appointments"] });
    },
  });

  const eventStyleGetter = (event: CalendarEvent) => {
    let backgroundColor = '#0E8C8C';
    if (event.type === 'initial') backgroundColor = '#8b5cf6';
    if (event.type === 'followup') backgroundColor = '#f59e0b';

    return {
      style: {
        backgroundColor,
        borderRadius: '6px',
        opacity: 0.8,
        color: 'white',
        border: '0px',
        display: 'block'
      }
    };
  };

  const onEventDrop = ({ event, start, end }: any) => {
    updateMutation.mutate({
      id: event.id,
      data: { start: new Date(start).toISOString() as any, end: new Date(end).toISOString() as any },
    });
    toast({
      title: "Запись перенесена",
      description: `Новое время: ${moment(start).format("HH:mm")} - ${moment(end).format("HH:mm")}`,
    });
  };

  const onEventResize = ({ event, start, end }: any) => {
    updateMutation.mutate({
      id: event.id,
      data: { start: new Date(start).toISOString() as any, end: new Date(end).toISOString() as any },
    });
  };

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-[50vh]">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="h-[calc(100vh-100px)] flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Календарь</h1>
            <p className="text-slate-500 mt-1">Управление расписанием и записями</p>
          </div>
          <Button className="bg-[#0E8C8C] hover:bg-[#0C7A7A]" onClick={() => setIsNewBookingOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Новая запись
          </Button>
        </div>

        <div className="flex-1 bg-white rounded-xl border shadow-sm p-4 overflow-hidden">
          <DnDCalendar
            localizer={localizer}
            events={events}
            startAccessor="start"
            endAccessor="end"
            style={{ height: '100%' }}
            messages={messages}
            defaultView={Views.WEEK}
            view={view}
            onView={setView}
            date={date}
            onNavigate={setDate}
            eventPropGetter={eventStyleGetter}
            min={new Date(0, 0, 0, 8, 0, 0)}
            max={new Date(0, 0, 0, 20, 0, 0)}
            resizable
            selectable
            onEventDrop={onEventDrop}
            onEventResize={onEventResize}
          />
        </div>
      </div>
      
      <NewBookingModal open={isNewBookingOpen} onOpenChange={setIsNewBookingOpen} />
    </MainLayout>
  );
}
