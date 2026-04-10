import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Bell, X, CheckCheck, FlaskConical, BookOpen, Calendar, AlertTriangle, ClipboardList, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { apiRequest } from "@/lib/queryClient";
import { formatDistanceToNow } from "date-fns";
import { ru } from "date-fns/locale";

interface Notification {
  id: string;
  userId: string;
  type: string;
  title: string;
  message: string;
  read: boolean;
  link?: string;
  createdAt: string;
}

const TYPE_CONFIG: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  lab: { icon: FlaskConical, color: "text-blue-600", bg: "bg-blue-50" },
  diary: { icon: BookOpen, color: "text-emerald-600", bg: "bg-emerald-50" },
  appointment: { icon: Calendar, color: "text-violet-600", bg: "bg-violet-50" },
  warning: { icon: AlertTriangle, color: "text-amber-600", bg: "bg-amber-50" },
  protocol: { icon: ClipboardList, color: "text-teal-600", bg: "bg-teal-50" },
  info: { icon: Info, color: "text-slate-500", bg: "bg-slate-50" },
};

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [, setLocation] = useLocation();
  const panelRef = useRef<HTMLDivElement>(null);
  const qc = useQueryClient();

  const { data: notifications = [] } = useQuery<Notification[]>({
    queryKey: ["/api/notifications"],
    refetchInterval: 30000,
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markRead = useMutation({
    mutationFn: (id: string) => apiRequest("PATCH", `/api/notifications/${id}/read`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["/api/notifications"] }),
  });

  const markAllRead = useMutation({
    mutationFn: () => apiRequest("POST", "/api/notifications/mark-all-read"),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["/api/notifications"] }),
  });

  const deleteNotif = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/notifications/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["/api/notifications"] }),
  });

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [open]);

  useEffect(() => {
    if (!("Notification" in window)) return;
    if (Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  const handleNotifClick = (notif: Notification) => {
    if (!notif.read) markRead.mutate(notif.id);
    if (notif.link) {
      setLocation(notif.link);
      setOpen(false);
    }
  };

  const showBrowserNotification = (notif: Notification) => {
    if (Notification.permission === "granted") {
      new Notification(notif.title, {
        body: notif.message,
        icon: "/favicon.ico",
      });
    }
  };

  const prevCountRef = useRef(unreadCount);
  useEffect(() => {
    if (unreadCount > prevCountRef.current) {
      const newest = notifications.find((n) => !n.read);
      if (newest) showBrowserNotification(newest);
    }
    prevCountRef.current = unreadCount;
  }, [unreadCount, notifications]);

  return (
    <div className="relative" ref={panelRef}>
      <Button
        variant="ghost"
        size="icon"
        className="relative"
        onClick={() => setOpen((o) => !o)}
        data-testid="button-notifications"
      >
        <Bell className={cn("h-5 w-5", unreadCount > 0 ? "text-primary" : "text-muted-foreground")} />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 h-4 w-4 rounded-full bg-destructive text-[10px] font-bold text-white flex items-center justify-center leading-none">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </Button>

      {open && (
        <div className="absolute right-0 top-12 z-50 w-96 rounded-xl border bg-background shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between px-4 py-3 border-b bg-muted/30">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-primary" />
              <span className="font-semibold text-sm">Уведомления</span>
              {unreadCount > 0 && (
                <Badge className="bg-destructive text-white text-[10px] px-1.5 py-0 h-4 rounded-full shadow-none">
                  {unreadCount}
                </Badge>
              )}
            </div>
            {unreadCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs text-muted-foreground hover:text-foreground gap-1"
                onClick={() => markAllRead.mutate()}
              >
                <CheckCheck className="h-3.5 w-3.5" />
                Прочитать все
              </Button>
            )}
          </div>

          <div className="max-h-[420px] overflow-y-auto divide-y">
            {notifications.length === 0 && (
              <div className="py-12 text-center text-sm text-muted-foreground">
                <Bell className="mx-auto h-8 w-8 text-muted-foreground/30 mb-3" />
                Нет уведомлений
              </div>
            )}
            {notifications.map((notif) => {
              const cfg = TYPE_CONFIG[notif.type] ?? TYPE_CONFIG.info;
              const Icon = cfg.icon;
              return (
                <div
                  key={notif.id}
                  className={cn(
                    "flex gap-3 px-4 py-3 cursor-pointer transition-colors hover:bg-muted/40 group",
                    !notif.read && "bg-primary/5"
                  )}
                  onClick={() => handleNotifClick(notif)}
                  data-testid={`notification-item-${notif.id}`}
                >
                  <div className={cn("mt-0.5 h-8 w-8 flex-shrink-0 rounded-full flex items-center justify-center", cfg.bg)}>
                    <Icon className={cn("h-4 w-4", cfg.color)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className={cn("text-sm leading-tight", !notif.read ? "font-semibold" : "font-medium text-muted-foreground")}>
                        {notif.title}
                      </p>
                      <button
                        className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 text-muted-foreground hover:text-destructive"
                        onClick={(e) => { e.stopPropagation(); deleteNotif.mutate(notif.id); }}
                        data-testid={`button-delete-notification-${notif.id}`}
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{notif.message}</p>
                    <p className="text-[10px] text-muted-foreground/60 mt-1">
                      {notif.createdAt
                        ? formatDistanceToNow(new Date(notif.createdAt), { addSuffix: true, locale: ru })
                        : "только что"}
                    </p>
                  </div>
                  {!notif.read && (
                    <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                  )}
                </div>
              );
            })}
          </div>

          {notifications.length > 0 && (
            <div className="border-t px-4 py-2 bg-muted/10 text-center">
              <button
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => { setOpen(false); }}
              >
                Закрыть
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
