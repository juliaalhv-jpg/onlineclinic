import { 
  Users, 
  Activity, 
  FileCheck, 
  AlertTriangle, 
  Plus, 
  ChevronRight,
  Target,
  Loader2,
  Bell,
  CalendarCheck
} from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { Client, Appointment } from "@shared/schema";

interface DashboardStats {
  activeClients: number;
  newConsultations: number;
  pendingAnalyses: number;
  lowCompliance: number;
}

interface FollowUpReminder {
  appointment: Appointment;
  client: Client | undefined;
}

export default function SpecialistDashboard() {
  const { data: stats, isLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/dashboard/stats"],
  });

  const { data: reminders = [] } = useQuery<FollowUpReminder[]>({
    queryKey: ["/api/dashboard/reminders"],
  });

  if (isLoading || !stats) {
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
      <div className="space-y-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Рабочий стол</h1>
            <p className="text-muted-foreground mt-1">Статистика по клиентам и задачам.</p>
          </div>
          <div className="flex items-center gap-2">
             <Link href="/protocols">
               <Button variant="outline">
                 <Plus className="mr-2 h-4 w-4" />
                 Новый протокол
               </Button>
             </Link>
             <Button className="shadow-md shadow-primary/20">
              <Plus className="mr-2 h-4 w-4" />
              Добавить клиента
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Link href="/crm">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Новые лиды</CardTitle>
                <Badge variant="outline" className="bg-slate-50">CRM</Badge>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground mt-1 flex items-center">
                  <span className="text-emerald-600 flex items-center mr-1">
                    <Plus className="h-3 w-3 mr-0.5" /> 3
                  </span>
                  требуют связи (24ч)
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/crm">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Анкеты в работе</CardTitle>
                <Target className="h-4 w-4 text-amber-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8</div>
                <p className="text-xs text-muted-foreground mt-1">
                  4 заполнены на 80%
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/crm">
            <Card className="hover:shadow-md transition-shadow border-primary/20 bg-primary/5 cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Активные клиенты</CardTitle>
                <Badge className="bg-primary/10 text-primary border-primary/20">VIP</Badge>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.activeClients}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  На сопровождении
                </p>
              </CardContent>
            </Card>
          </Link>

          <Card className="bg-destructive/5 border-destructive/20 hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-destructive">Алерты риска</CardTitle>
              <AlertTriangle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">{stats.lowCompliance + 1}</div>
              <p className="text-xs text-destructive/80 mt-1">
                Низкий комплаенс или симптомы
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-8 md:grid-cols-12">
          
          <Card className="col-span-8 shadow-sm">
            <CardHeader className="px-6 py-5 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Воронка CRM</CardTitle>
                  <CardDescription>Статусы потенциальных клиентов</CardDescription>
                </div>
                <Link href="/crm">
                  <Button variant="ghost" size="sm" className="text-primary">
                    Перейти в CRM <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent className="p-4 overflow-x-auto">
              <div className="flex gap-4 min-w-[600px]">
                {['Новый лид', 'Анкеты в работе', 'Активные клиенты'].map((stage, i) => (
                  <div key={stage} className="flex-1 space-y-3">
                    <div className="flex items-center justify-between px-2 py-1 bg-muted/50 rounded text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      <span>{stage}</span>
                      <span className="bg-background px-1.5 rounded">{[4, 8, 24][i]}</span>
                    </div>
                    <div className="space-y-2">
                       {i === 2 && (
                         <div className="p-2 bg-background border rounded shadow-sm hover:border-primary cursor-pointer transition-colors">
                            <p className="text-xs font-semibold">Мария Петрова</p>
                            <div className="flex items-center gap-1 mt-1">
                               <Badge variant="outline" className="text-[8px] h-4 px-1 bg-emerald-50 text-emerald-700">95% анкета</Badge>
                            </div>
                         </div>
                       )}
                       <div className="h-20 bg-muted/20 border-2 border-dashed rounded flex items-center justify-center text-muted-foreground/30">
                          <Plus className="h-4 w-4" />
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="col-span-4 space-y-6">
            <Card className="border-destructive/20 bg-destructive/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                  Критические алерты
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3 p-2 rounded bg-background border border-destructive/10">
                   <div className="h-2 w-2 rounded-full bg-destructive mt-1.5 shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
                   <div>
                     <p className="text-xs font-bold">Симптом &gt; 8: Болезненность</p>
                     <p className="text-[10px] text-muted-foreground">Клиент: Алексей И. (2 ч. назад)</p>
                   </div>
                </div>
                <div className="flex items-start gap-3 p-2 rounded bg-background border border-amber-200">
                   <div className="h-2 w-2 rounded-full bg-amber-500 mt-1.5" />
                   <div>
                     <p className="text-xs font-bold">Комплаенс упал до 42%</p>
                     <p className="text-[10px] text-muted-foreground">Клиент: Сергей С. (Вчера)</p>
                   </div>
                </div>
              </CardContent>
            </Card>

            <Card className={reminders.length > 0 ? "border-blue-200 bg-blue-50/30" : ""}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Bell className={`h-4 w-4 ${reminders.length > 0 ? "text-blue-600" : "text-muted-foreground"}`} />
                  Последующий контроль
                  {reminders.length > 0 && (
                    <Badge className="ml-auto bg-blue-100 text-blue-700 border-blue-200 text-[10px]">
                      {reminders.length}
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {reminders.length === 0 ? (
                  <div className="text-center py-4 text-muted-foreground">
                    <CalendarCheck className="h-8 w-8 mx-auto mb-2 opacity-20" />
                    <p className="text-xs">Нет завершённых консультаций за последние 7 дней без последующего контроля</p>
                  </div>
                ) : (
                  reminders.slice(0, 4).map(({ appointment, client }) => (
                    <div key={appointment.id} className="flex items-start gap-3 p-2 rounded bg-background border border-blue-100">
                      <div className="h-2 w-2 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold truncate">{client?.fullName ?? "Клиент"}</p>
                        <p className="text-[10px] text-muted-foreground truncate">{appointment.title}</p>
                        <p className="text-[10px] text-blue-600 mt-0.5">
                          {new Date(appointment.start).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })}
                        </p>
                      </div>
                      {client && (
                        <Link href={`/patients/${client.id}`}>
                          <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0">
                            <ChevronRight className="h-3 w-3" />
                          </Button>
                        </Link>
                      )}
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
