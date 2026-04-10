import { useState, useMemo } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Calendar as BigCalendar, momentLocalizer, Views, View } from "react-big-calendar";
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "react-big-calendar/lib/addons/dragAndDrop/styles.css";
import "moment/locale/ru";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Loader2, Clock, Bell, User, ChevronRight, CalendarDays } from "lucide-react";
import NewBookingModal from "@/components/appointments/NewBookingModal";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import type { Appointment, Client } from "@shared/schema";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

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
  agenda: 'Событие',
  date: 'Дата',
  time: 'Время',
  event: 'Событие',
  noEventsInRange: 'Нет событий в этом диапазоне',
};

function formatEventTime(start: Date, end: Date) {
  return `${moment(start).format("HH:mm")} – ${moment(end).format("HH:mm")}`;
}

function isUpcoming(date: Date) {
  return date >= new Date();
}

function isToday(date: Date) {
  return moment(date).isSame(moment(), "day");
}

function isTomorrow(date: Date) {
  return moment(date).isSame(moment().add(1, "day"), "day");
}

function getEventLabel(date: Date) {
  if (isToday(date)) return { label: "Сегодня", color: "bg-emerald-100 text-emerald-700" };
  if (isTomorrow(date)) return { label: "Завтра", color: "bg-blue-100 text-blue-700" };
  return { label: moment(date).format("D MMM"), color: "bg-slate-100 text-slate-600" };
}

const TYPE_COLOR: Record<string, string> = {
  initial: "bg-violet-500",
  consultation: "bg-[#0E8C8C]",
  followup: "bg-amber-500",
};

const TYPE_LABEL: Record<string, string> = {
  initial: "Первичная",
  consultation: "Консультация",
  followup: "Повторная",
};

export default function CalendarPage() {
  const [isNewBookingOpen, setIsNewBookingOpen] = useState(false);
  const [view, setView] = useState<View>(Views.WEEK);
  const [date, setDate] = useState(new Date());
  const { toast } = useToast();

  const { data: appointments = [], isLoading: isLoadingApts } = useQuery<Appointment[]>({
    queryKey: ["/api/appointments"],
  });

  const { data: clients = [] } = useQuery<Client[]>({
    queryKey: ["/api/clients"],
  });

  const events: CalendarEvent[] = useMemo(() =>
    appointments.map(apt => ({
      ...apt,
      start: new Date(apt.start),
      end: new Date(apt.end),
    })),
    [appointments]
  );

  const upcomingEvents = useMemo(() => {
    const now = new Date();
    return appointments
      .map(apt => ({ ...apt, startDate: new Date(apt.start), endDate: new Date(apt.end) }))
      .filter(apt => apt.startDate >= now)
      .sort((a, b) => a.startDate.getTime() - b.startDate.getTime())
      .slice(0, 10);
  }, [appointments]);

  const todayEvents = useMemo(() => {
    return appointments
      .map(apt => ({ ...apt, startDate: new Date(apt.start), endDate: new Date(apt.end) }))
      .filter(apt => isToday(new Date(apt.start)))
      .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
  }, [appointments]);

  const tomorrowEvents = useMemo(() => {
    return appointments
      .map(apt => ({ ...apt, startDate: new Date(apt.start), endDate: new Date(apt.end) }))
      .filter(apt => isTomorrow(new Date(apt.start)))
      .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
  }, [appointments]);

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
        opacity: 0.85,
        color: 'white',
        border: '0px',
        display: 'block',
        fontSize: '12px',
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

  const getClientName = (clientId: string) => {
    const client = clients.find(c => c.id === clientId);
    return client?.fullName || null;
  };

  if (isLoadingApts) {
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
      <div className="flex gap-6 h-[calc(100vh-80px)]">
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">Календарь</h1>
              <p className="text-slate-500 mt-0.5 text-sm">
                {todayEvents.length > 0
                  ? `Сегодня ${todayEvents.length} ${todayEvents.length === 1 ? "запись" : "записи"}`
                  : "Сегодня нет записей"}
              </p>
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

        <div className="w-72 shrink-0 flex flex-col gap-3 overflow-y-auto pb-4">
          {todayEvents.length > 0 && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 space-y-2">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-emerald-600" />
                <span className="text-sm font-semibold text-emerald-800">Сегодня</span>
                <Badge className="ml-auto bg-emerald-200 text-emerald-800 text-[10px] shadow-none">{todayEvents.length}</Badge>
              </div>
              {todayEvents.map(apt => {
                const clientName = getClientName(apt.clientId);
                return (
                  <div key={apt.id} className="bg-white rounded-lg border border-emerald-100 p-2.5 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <div className={cn("h-2 w-2 rounded-full shrink-0", TYPE_COLOR[apt.type] || "bg-slate-400")} />
                      <span className="text-xs font-semibold text-slate-800 truncate flex-1">{apt.title}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                      <Clock className="h-3 w-3" />
                      <span>{formatEventTime(new Date(apt.start), new Date(apt.end))}</span>
                    </div>
                    {clientName && (
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                        <User className="h-3 w-3" />
                        <span className="truncate">{clientName}</span>
                      </div>
                    )}
                    {apt.price && (
                      <p className="text-[11px] font-medium text-[#0E8C8C]">{apt.price.toLocaleString("ru-RU")} ₽</p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {tomorrowEvents.length > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 space-y-2">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-semibold text-blue-800">Завтра</span>
                <Badge className="ml-auto bg-blue-200 text-blue-800 text-[10px] shadow-none">{tomorrowEvents.length}</Badge>
              </div>
              {tomorrowEvents.map(apt => {
                const clientName = getClientName(apt.clientId);
                return (
                  <div key={apt.id} className="bg-white rounded-lg border border-blue-100 p-2.5 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <div className={cn("h-2 w-2 rounded-full shrink-0", TYPE_COLOR[apt.type] || "bg-slate-400")} />
                      <span className="text-xs font-semibold text-slate-800 truncate flex-1">{apt.title}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                      <Clock className="h-3 w-3" />
                      <span>{formatEventTime(new Date(apt.start), new Date(apt.end))}</span>
                    </div>
                    {clientName && (
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                        <User className="h-3 w-3" />
                        <span className="truncate">{clientName}</span>
                      </div>
                    )}
                    {apt.price && (
                      <p className="text-[11px] font-medium text-[#0E8C8C]">{apt.price.toLocaleString("ru-RU")} ₽</p>
                    )}
                    <div className="flex items-center gap-1 text-[10px] text-amber-600 font-medium">
                      <Bell className="h-2.5 w-2.5" />
                      Напоминание отправлено
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="bg-white border rounded-xl p-3 space-y-2 flex-1">
            <div className="flex items-center gap-2 mb-1">
              <CalendarDays className="h-4 w-4 text-slate-500" />
              <span className="text-sm font-semibold text-slate-800">Предстоящие записи</span>
            </div>

            {upcomingEvents.length === 0 ? (
              <div className="text-center py-8">
                <CalendarDays className="h-8 w-8 mx-auto mb-2 opacity-20" />
                <p className="text-xs text-muted-foreground">Нет предстоящих записей</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3 text-xs"
                  onClick={() => setIsNewBookingOpen(true)}
                >
                  <Plus className="h-3 w-3 mr-1" /> Создать запись
                </Button>
              </div>
            ) : (
              upcomingEvents.map(apt => {
                const clientName = getClientName(apt.clientId);
                const tag = getEventLabel(new Date(apt.start));
                const dayBefore = moment(apt.startDate).subtract(1, "day").isSame(moment(), "day");

                return (
                  <div
                    key={apt.id}
                    className="flex items-start gap-2.5 p-2.5 rounded-lg border border-slate-100 hover:border-[#0E8C8C]/30 hover:bg-[#0E8C8C]/5 transition-all cursor-default"
                  >
                    <div className={cn("h-2 w-2 rounded-full shrink-0 mt-1.5", TYPE_COLOR[apt.type] || "bg-slate-400")} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1 mb-0.5">
                        <span className="text-xs font-semibold text-slate-800 truncate flex-1">{apt.title}</span>
                        <Badge className={cn("text-[9px] h-4 px-1.5 shrink-0 shadow-none", tag.color)}>{tag.label}</Badge>
                      </div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-1">
                        <Clock className="h-2.5 w-2.5" />
                        {moment(apt.startDate).format("D MMM")}, {formatEventTime(apt.startDate, apt.endDate)}
                      </div>
                      {clientName && (
                        <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5 truncate">
                          <User className="h-2.5 w-2.5 shrink-0" />
                          <span className="truncate">{clientName}</span>
                        </div>
                      )}
                      {apt.price && (
                        <p className="text-[11px] text-[#0E8C8C] font-medium mt-0.5">{apt.price.toLocaleString("ru-RU")} ₽</p>
                      )}
                      {dayBefore && (
                        <div className="flex items-center gap-1 mt-1 text-[10px] text-amber-600 font-medium">
                          <Bell className="h-2.5 w-2.5" />
                          Завтра — уведомление клиенту
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="bg-slate-50 rounded-xl border p-3">
            <div className="flex gap-3 text-[11px] text-muted-foreground">
              <div className="flex items-center gap-1.5"><div className="h-2 w-2 rounded-full bg-violet-500" /> Первичная</div>
              <div className="flex items-center gap-1.5"><div className="h-2 w-2 rounded-full bg-[#0E8C8C]" /> Консультация</div>
              <div className="flex items-center gap-1.5"><div className="h-2 w-2 rounded-full bg-amber-500" /> Повторная</div>
            </div>
          </div>
        </div>
      </div>

      <NewBookingModal open={isNewBookingOpen} onOpenChange={setIsNewBookingOpen} />
    </MainLayout>
  );
}
