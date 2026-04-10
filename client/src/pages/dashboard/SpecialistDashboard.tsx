import { 
  Users, 
  Activity, 
  AlertTriangle, 
  Plus, 
  ChevronRight,
  Target,
  Loader2,
  Bell,
  CalendarCheck,
  TrendingDown,
  UserCheck,
  ClipboardList
} from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { Appointment } from "@shared/schema";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface CrmClientEntry {
  id: string;
  fullName: string;
  email: string | null;
  compliance: number | null;
}

interface DashboardStats {
  activeClients: number;
  newConsultations: number;
  pendingAnalyses: number;
  lowCompliance: number;
  newLeads: number;
  questionnairesInProgress: number;
  crmActiveClients: number;
  crmNewLeadClients: CrmClientEntry[];
  crmQuestClients: CrmClientEntry[];
  crmActiveClientsList: CrmClientEntry[];
  lowComplianceAlerts: { id: string; fullName: string; compliance: number | null }[];
  totalClients: number;
}

interface FollowUpReminder {
  appointment: Appointment;
  client: { id: string; fullName: string } | undefined;
}

export default function SpecialistDashboard() {
  const { toast } = useToast();
  const qc = useQueryClient();

  const { data: stats, isLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/dashboard/stats"],
  });

  const { data: reminders = [] } = useQuery<FollowUpReminder[]>({
    queryKey: ["/api/dashboard/reminders"],
  });

  const [addClientOpen, setAddClientOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newStage, setNewStage] = useState("new_lead");

  const createClientMutation = useMutation({
    mutationFn: () => apiRequest("POST", "/api/clients", {
      fullName: newName,
      email: newEmail || "",
      phone: newPhone || "",
      status: newStage === "active_client" ? "active" : "new",
      crmStage: newStage,
      diagnosis: [],
      accessibleLessons: [],
    }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["/api/clients"] });
      qc.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
      toast({ title: "Клиент добавлен" });
      setAddClientOpen(false);
      setNewName(""); setNewEmail(""); setNewPhone(""); setNewStage("new_lead");
    },
    onError: () => toast({ title: "Ошибка", variant: "destructive" }),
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

  const hasAlerts = (stats.lowComplianceAlerts?.length ?? 0) > 0;

  return (
    <MainLayout>
      <div className="space-y-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Рабочий стол</h1>
            <p className="text-muted-foreground mt-1">
              Всего клиентов: <strong>{stats.totalClients}</strong> · Активных: <strong>{stats.activeClients}</strong>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/protocols">
              <Button variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                Новый протокол
              </Button>
            </Link>
            <Button className="shadow-md shadow-primary/20" onClick={() => setAddClientOpen(true)}>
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
                <div className="text-2xl font-bold">{stats.newLeads}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stats.newLeads === 0 ? "Нет новых лидов" : `${stats.newLeads} ожидают связи`}
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/crm">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">На оплату</CardTitle>
                <Target className="h-4 w-4 text-amber-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.questionnairesInProgress}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stats.questionnairesInProgress === 0 ? "Нет в этом статусе" : "Ожидают оплаты"}
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/crm">
            <Card className="hover:shadow-md transition-shadow border-primary/20 bg-primary/5 cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Активные клиенты</CardTitle>
                <UserCheck className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.activeClients}</div>
                <p className="text-xs text-muted-foreground mt-1">На сопровождении</p>
              </CardContent>
            </Card>
          </Link>

          <Card className={hasAlerts ? "bg-destructive/5 border-destructive/20 hover:shadow-md transition-shadow" : "hover:shadow-md transition-shadow"}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className={`text-sm font-medium ${hasAlerts ? "text-destructive" : ""}`}>
                Алерты риска
              </CardTitle>
              <AlertTriangle className={`h-4 w-4 ${hasAlerts ? "text-destructive" : "text-muted-foreground"}`} />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${hasAlerts ? "text-destructive" : ""}`}>
                {stats.lowCompliance}
              </div>
              <p className={`text-xs mt-1 ${hasAlerts ? "text-destructive/80" : "text-muted-foreground"}`}>
                {stats.lowCompliance === 0 ? "Всё в порядке" : "Низкий комплаенс"}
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
                  <CardDescription>Реальные данные по статусам клиентов</CardDescription>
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
                {[
                  { label: "Новый лид", count: stats.newLeads ?? 0, clients: stats.crmNewLeadClients ?? [], color: "text-slate-600" },
                  { label: "На оплату", count: stats.questionnairesInProgress ?? 0, clients: stats.crmQuestClients ?? [], color: "text-amber-600" },
                  { label: "Активные клиенты", count: stats.crmActiveClients ?? 0, clients: stats.crmActiveClientsList ?? [], color: "text-emerald-600" },
                ].map((stage) => (
                  <div key={stage.label} className="flex-1 space-y-3">
                    <div className="flex items-center justify-between px-2 py-1 bg-muted/50 rounded text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      <span>{stage.label}</span>
                      <span className={`bg-background px-1.5 rounded font-bold ${stage.color}`}>{stage.count}</span>
                    </div>
                    <div className="space-y-2">
                      {stage.clients.length === 0 ? (
                        <div className="h-16 bg-muted/20 border-2 border-dashed rounded flex items-center justify-center text-muted-foreground/40 text-xs">
                          Пусто
                        </div>
                      ) : (
                        stage.clients.map(c => (
                          <Link key={c.id} href={`/patients/${c.id}`}>
                            <div className="p-2 bg-background border rounded shadow-sm hover:border-primary cursor-pointer transition-colors">
                              <p className="text-xs font-semibold truncate">{c.fullName}</p>
                              {c.compliance !== null && (
                                <div className="flex items-center gap-1 mt-1">
                                  <Badge variant="outline" className={`text-[8px] h-4 px-1 ${c.compliance >= 70 ? "bg-emerald-50 text-emerald-700" : c.compliance >= 40 ? "bg-amber-50 text-amber-700" : "bg-red-50 text-red-700"}`}>
                                    {c.compliance}% анкета
                                  </Badge>
                                </div>
                              )}
                            </div>
                          </Link>
                        ))
                      )}
                      {stage.count > stage.clients.length && (
                        <p className="text-[10px] text-center text-muted-foreground">
                          +{stage.count - stage.clients.length} ещё
                        </p>
                      )}
                      <div
                        className="h-10 bg-muted/20 border-2 border-dashed rounded flex items-center justify-center text-muted-foreground/30 cursor-pointer hover:bg-muted/40 transition-colors"
                        onClick={() => setAddClientOpen(true)}
                      >
                        <Plus className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="col-span-4 space-y-6">
            <Card className={hasAlerts ? "border-destructive/20 bg-destructive/5" : ""}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <AlertTriangle className={`h-4 w-4 ${hasAlerts ? "text-destructive" : "text-muted-foreground"}`} />
                  {hasAlerts ? "Критические алерты" : "Алерты"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {(stats.lowComplianceAlerts?.length ?? 0) === 0 ? (
                  <div className="text-center py-4 text-muted-foreground">
                    <Activity className="h-6 w-6 mx-auto mb-2 opacity-20" />
                    <p className="text-xs">Все клиенты в норме</p>
                  </div>
                ) : (
                  (stats.lowComplianceAlerts ?? []).slice(0, 4).map(alert => (
                    <Link key={alert.id} href={`/patients/${alert.id}`}>
                      <div className="flex items-start gap-3 p-2 rounded bg-background border border-destructive/10 hover:border-destructive/30 cursor-pointer transition-colors">
                        <div className="h-2 w-2 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                        <div className="min-w-0">
                          <p className="text-xs font-bold truncate">{alert.fullName}</p>
                          <p className="text-[10px] text-muted-foreground">
                            Комплаенс {alert.compliance ?? 0}%
                          </p>
                        </div>
                        <TrendingDown className="h-3 w-3 text-destructive shrink-0 mt-0.5" />
                      </div>
                    </Link>
                  ))
                )}
              </CardContent>
            </Card>

            <Card className={reminders.length > 0 ? "border-blue-200 bg-blue-50/30" : ""}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Bell className={`h-4 w-4 ${reminders.length > 0 ? "text-blue-600" : "text-muted-foreground"}`} />
                  Последующий контроль
                  {reminders.length > 0 && (
                    <Badge className="ml-auto bg-blue-100 text-blue-700 border-blue-200 text-[10px] shadow-none">
                      {reminders.length}
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {reminders.length === 0 ? (
                  <div className="text-center py-4 text-muted-foreground">
                    <CalendarCheck className="h-8 w-8 mx-auto mb-2 opacity-20" />
                    <p className="text-xs">Нет незакрытых консультаций за 7 дней</p>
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

      <Dialog open={addClientOpen} onOpenChange={setAddClientOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-[#0E8C8C]" />
              Новый клиент
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>ФИО *</Label>
              <Input value={newName} onChange={e => setNewName(e.target.value)} placeholder="Введите имя клиента" />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input type="email" value={newEmail} onChange={e => setNewEmail(e.target.value)} placeholder="email@example.com" />
            </div>
            <div className="space-y-2">
              <Label>Телефон</Label>
              <Input value={newPhone} onChange={e => setNewPhone(e.target.value)} placeholder="+7 (900) 000-00-00" />
            </div>
            <div className="space-y-2">
              <Label>Статус в CRM</Label>
              <Select value={newStage} onValueChange={setNewStage}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new_lead">Новый лид</SelectItem>
                  <SelectItem value="questionnaire_in_progress">На оплату</SelectItem>
                  <SelectItem value="active_client">Активный клиент</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setAddClientOpen(false)}>Отмена</Button>
            <Button
              className="bg-[#0E8C8C] hover:bg-[#0C7A7A]"
              onClick={() => { if (newName.trim()) createClientMutation.mutate(); }}
              disabled={!newName.trim() || createClientMutation.isPending}
            >
              {createClientMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Создать
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
