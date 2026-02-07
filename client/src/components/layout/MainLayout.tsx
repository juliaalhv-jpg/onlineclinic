import { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  ClipboardList, 
  BookOpen, 
  Settings, 
  Calendar, 
  BarChart,
  LogOut,
  Bell,
  Database,
  Utensils
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";

const NAVIGATION_ITEMS = [
  { icon: LayoutDashboard, label: "Рабочий стол", href: "/dashboard" },
  { icon: BarChart, label: "CRM", href: "/crm" },
  { icon: Users, label: "Клиенты", href: "/patients" },
  { icon: FileText, label: "Анализы", href: "/labs" },
  // Food Diary removed from sidebar as requested
  { icon: ClipboardList, label: "Протоколы", href: "/protocols" },
  { icon: BookOpen, label: "База знаний", href: "/knowledge" },
  { icon: Calendar, label: "Календарь", href: "/calendar" },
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
  const initials = userName.split(" ").map(n => n[0]).join("").slice(0, 2);

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r bg-sidebar text-sidebar-foreground flex flex-col transition-all">
      {/* Brand */}
      <div className="flex h-16 items-center border-b px-6">
        <div className="flex items-center gap-2 font-bold text-xl text-primary">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
            <span className="text-lg">+</span>
          </div>
          Онлайн КЛИНИКА
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
        {NAVIGATION_ITEMS.map((item) => {
          const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
          return (
            <Link key={item.href} href={item.href}>
              <a className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                isActive 
                  ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm" 
                  : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground"
              )}>
                <item.icon className={cn("h-4 w-4", isActive ? "text-primary" : "text-muted-foreground")} />
                {item.label}
              </a>
            </Link>
          );
        })}

        <div className="pt-6 mt-6 border-t px-3">
          <div className="text-xs font-semibold text-muted-foreground mb-2 px-3 uppercase tracking-wider">
            Инструменты
          </div>
          <Link href="/settings/profile">
            <a className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
              location === "/settings/profile" ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm" : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground"
            )}>
              <Settings className="h-4 w-4" />
              Профиль и настройки
            </a>
          </Link>
        </div>
      </nav>

      <div className="border-t p-4">
        <Link href="/settings/profile">
          <div className="flex items-center gap-3 mb-4 cursor-pointer hover:bg-sidebar-accent/50 rounded-md p-1 transition-colors">
            <Avatar className="h-10 w-10 border shadow-sm">
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">{userName}</p>
              <p className="text-[11px] text-muted-foreground truncate leading-tight">
                {user?.role === "specialist" ? "Специалист" : user?.role === "admin" ? "Администратор" : "Клиент"}
              </p>
            </div>
          </div>
        </Link>
        <Button 
          variant="outline" 
          size="sm" 
          className="w-full justify-start text-muted-foreground h-8 text-xs hover:text-destructive hover:border-destructive/50"
          onClick={handleLogout}
          data-testid="button-logout"
        >
          <LogOut className="mr-2 h-3.5 w-3.5" />
          Выйти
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
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5 text-muted-foreground" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-destructive" />
        </Button>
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
