import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  ClipboardList, 
  BookOpen, 
  Calendar, 
  BarChart,
  LogOut,
  Database,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { NotificationBell } from "@/components/NotificationBell";

const NAVIGATION_ITEMS = [
  { icon: LayoutDashboard, label: "Рабочий стол", href: "/dashboard" },
  { icon: Calendar, label: "Календарь", href: "/calendar" },
  { icon: BarChart, label: "CRM", href: "/crm" },
  { icon: Users, label: "Клиенты", href: "/patients" },
  { icon: FileText, label: "Анализы", href: "/labs" },
  { icon: ClipboardList, label: "Протоколы", href: "/protocols" },
  { icon: BookOpen, label: "База знаний", href: "/knowledge" },
  { icon: BarChart, label: "Отчёты", href: "/reports" },
  { icon: Database, label: "Справочники", href: "/references" },
];

export function Sidebar() {
  const [location, setLocation] = useLocation();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    setLocation("/");
  };

  const userName = user?.name || "Пользователь";
  const initials = userName.split(" ").map((n: string) => n[0]).join("").slice(0, 2).toUpperCase();
  const isSettingsActive = location.startsWith("/settings");

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r bg-sidebar text-sidebar-foreground flex flex-col transition-all">
      <div className="flex h-16 items-center border-b px-6">
        <div className="flex items-center gap-2 font-bold text-xl text-primary">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
            <span className="text-lg">+</span>
          </div>
          Онлайн КЛИНИКА
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
        {NAVIGATION_ITEMS.map((item) => {
          const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground"
              )}
            >
              <item.icon className={cn("h-4 w-4", isActive ? "text-primary" : "text-muted-foreground")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t p-3">
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-3 p-2.5 rounded-xl transition-colors group w-full mb-2",
            isSettingsActive
              ? "bg-primary/10 ring-1 ring-primary/20"
              : "hover:bg-sidebar-accent/50"
          )}
          data-testid="link-settings"
        >
          <Avatar className={cn("h-9 w-9 border-2 shrink-0 transition-colors", isSettingsActive ? "border-primary/40" : "border-transparent group-hover:border-primary/20")}>
            <AvatarFallback className={cn("text-sm font-bold", isSettingsActive ? "bg-primary text-primary-foreground" : "bg-muted-foreground/10 text-muted-foreground")}>
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className={cn("text-sm font-semibold truncate leading-tight", isSettingsActive ? "text-primary" : "text-slate-800")}>
              {userName}
            </p>
            <p className="text-[11px] text-muted-foreground truncate leading-tight">
              {user?.role === "specialist" ? "Специалист · Настройки" : user?.role === "admin" ? "Администратор" : "Клиент"}
            </p>
          </div>
          <ChevronRight className={cn("h-3.5 w-3.5 shrink-0 transition-colors", isSettingsActive ? "text-primary" : "text-muted-foreground/50 group-hover:text-muted-foreground")} />
        </Link>

        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start text-muted-foreground h-8 text-xs hover:text-destructive hover:bg-destructive/5"
          onClick={handleLogout}
          data-testid="button-logout"
        >
          <LogOut className="mr-2 h-3.5 w-3.5" />
          Выйти из кабинета
        </Button>
      </div>
    </aside>
  );
}

export function Topbar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/95 px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60 pl-72">
      <div className="flex-1">
        <h1 className="text-lg font-semibold text-foreground">
          Панель управления
        </h1>
      </div>
      <div className="flex items-center gap-2">
        <NotificationBell />
      </div>
    </header>
  );
}

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-muted/20 font-sans">
      <Sidebar />
      <Topbar />
      <main className="pl-64 pt-6 p-8 max-w-7xl mx-auto animate-in fade-in duration-500 slide-in-from-bottom-2">
        {children}
      </main>
    </div>
  );
}
