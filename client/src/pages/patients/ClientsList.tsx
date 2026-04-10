import { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  Plus,
  ArrowUpDown,
  Loader2,
  Send,
  UserPlus,
  CheckCircle2
} from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow 
} from "@/components/ui/table";
import { 
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, 
  DropdownMenuSeparator, DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Client } from "@shared/schema";

const CRM_STAGES = [
  { value: "new_lead", label: "Лид", color: "bg-slate-100 text-slate-700 border-slate-200" },
  { value: "questionnaire_in_progress", label: "На оплату", color: "bg-amber-100 text-amber-700 border-amber-200" },
  { value: "active_client", label: "Активный клиент", color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
];

function getCrmLabel(stage?: string | null) {
  return CRM_STAGES.find(s => s.value === stage) ?? CRM_STAGES[0];
}

interface AddClientForm {
  fullName: string;
  phone: string;
  email: string;
  crmStage: string;
}

export default function ClientsList() {
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const qc = useQueryClient();
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [addForm, setAddForm] = useState<AddClientForm>({ 
    fullName: "", phone: "", email: "", crmStage: "new_lead" 
  });
  const [savedClient, setSavedClient] = useState<Client | null>(null);

  const { data: clients = [], isLoading } = useQuery<Client[]>({
    queryKey: ["/api/clients"],
  });

  const createClient = useMutation({
    mutationFn: async (data: AddClientForm) => {
      const res = await apiRequest("POST", "/api/clients", {
        fullName: data.fullName,
        phone: data.phone,
        email: data.email || `pending-${Date.now()}@clinic.ru`,
        age: 0,
        gender: "unknown",
        status: data.crmStage === "active_client" ? "active" : "new",
        crmStage: data.crmStage,
        compliance: 0,
        diagnosis: [],
        accessibleLessons: [],
      });
      return res.json();
    },
    onSuccess: (client: Client) => {
      qc.invalidateQueries({ queryKey: ["/api/clients"] });
      setSavedClient(client);
    },
    onError: () => {
      toast({ title: "Ошибка", description: "Не удалось добавить клиента", variant: "destructive" });
    },
  });

  const handleAddClient = () => {
    if (!addForm.fullName || !addForm.phone) {
      toast({ title: "Ошибка", description: "Заполните ФИО и телефон", variant: "destructive" });
      return;
    }
    createClient.mutate(addForm);
  };

  const filteredClients = clients.filter(p => 
    p.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Клиенты</h1>
            <p className="text-muted-foreground mt-1">Управление базой клиентов и мониторинг их статуса.</p>
          </div>
          <Button className="shadow-lg shadow-primary/20 bg-[#0E8C8C] hover:bg-[#0C7A7A]" onClick={() => { setShowAddDialog(true); setSavedClient(null); setAddForm({ fullName: "", phone: "", email: "", crmStage: "new_lead" }); }}>
            <UserPlus className="mr-2 h-4 w-4" />
            Добавить клиента
          </Button>
        </div>

        <Card>
          <CardHeader className="p-4 md:p-6">
            <div className="flex flex-col md:flex-row gap-4 justify-between">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Поиск по имени или email..." 
                  className="pl-9" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  data-testid="input-client-search"
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
                <Button variant="outline">
                  <ArrowUpDown className="mr-2 h-4 w-4" />
                  Сортировка
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : filteredClients.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center text-muted-foreground gap-3">
                <UserPlus className="h-12 w-12 text-muted-foreground/30" />
                <p className="font-medium">Клиентов нет</p>
                <p className="text-sm">Нажмите «Добавить клиента», чтобы начать</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[280px]">Клиент</TableHead>
                    <TableHead>Воронка</TableHead>
                    <TableHead>Статус</TableHead>
                    <TableHead>Комплаенс</TableHead>
                    <TableHead>Последний визит</TableHead>
                    <TableHead className="text-right">Действия</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredClients.map((client) => {
                    const stage = getCrmLabel(client.crmStage);
                    return (
                      <TableRow key={client.id} className="group cursor-pointer hover:bg-muted/30" onClick={() => setLocation(`/patients/${client.id}`)}>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-9 w-9">
                              <AvatarImage src={client.avatar ?? undefined} />
                              <AvatarFallback>{client.fullName[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold text-foreground">{client.fullName}</p>
                              <p className="text-xs text-muted-foreground">{client.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell onClick={(e) => e.stopPropagation()}>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Badge variant="outline" className={`cursor-pointer ${stage.color} hover:opacity-80`} data-testid={`badge-stage-${client.id}`}>
                                {stage.label}
                              </Badge>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start">
                              <DropdownMenuLabel className="text-xs">Изменить этап воронки</DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              {CRM_STAGES.map(s => (
                                <DropdownMenuItem key={s.value} className="gap-2">
                                  <Badge variant="outline" className={`text-xs ${s.color}`}>{s.label}</Badge>
                                </DropdownMenuItem>
                              ))}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                        <TableCell>
                          <Badge variant={client.status === 'active' ? 'default' : 'secondary'} className={client.status === 'active' ? 'bg-emerald-100 text-emerald-700 border-emerald-200 shadow-none' : ''}>
                            {client.status === 'new' ? 'Новый' : client.status === 'active' ? 'Активен' : 'Архив'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="h-2 w-16 bg-muted rounded-full overflow-hidden">
                              <div 
                                className={`h-full ${client.compliance > 80 ? "bg-emerald-500" : client.compliance < 50 ? "bg-destructive" : "bg-amber-500"}`} 
                                style={{ width: `${client.compliance}%` }}
                              />
                            </div>
                            <span className="text-xs font-medium">{client.compliance}%</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground text-sm">
                          {client.lastVisit ?? "—"}
                        </TableCell>
                        <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" data-testid={`button-client-menu-${client.id}`}>
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Действия</DropdownMenuLabel>
                              <DropdownMenuItem onClick={() => setLocation(`/patients/${client.id}`)}>
                                Открыть карту
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => setLocation(`/protocols`)}>
                                Создать протокол
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-destructive">Архивировать</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>

      <Dialog open={showAddDialog} onOpenChange={(open) => { setShowAddDialog(open); if (!open) setSavedClient(null); }}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-[#0E8C8C]" /> 
              {savedClient ? "Клиент добавлен" : "Добавить клиента"}
            </DialogTitle>
          </DialogHeader>

          {!savedClient ? (
            <div className="space-y-4 py-2">
              <div className="space-y-2">
                <Label>ФИО *</Label>
                <Input placeholder="Иванова Анна Сергеевна" value={addForm.fullName} onChange={(e) => setAddForm({ ...addForm, fullName: e.target.value })} autoComplete="off" data-testid="input-client-name" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Телефон *</Label>
                  <Input type="tel" placeholder="+7 (999) 000-00-00" value={addForm.phone} onChange={(e) => setAddForm({ ...addForm, phone: e.target.value })} autoComplete="off" data-testid="input-client-phone" />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input type="email" placeholder="client@email.ru" value={addForm.email} onChange={(e) => setAddForm({ ...addForm, email: e.target.value })} autoComplete="off" data-testid="input-client-email" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Этап воронки</Label>
                <div className="grid grid-cols-3 gap-2">
                  {CRM_STAGES.map(stage => (
                    <button
                      key={stage.value}
                      type="button"
                      onClick={() => setAddForm({ ...addForm, crmStage: stage.value })}
                      className={`px-3 py-2 rounded-lg border-2 text-xs font-medium transition-all ${addForm.crmStage === stage.value ? `${stage.color} border-current` : "border-slate-200 text-slate-500 hover:border-slate-300"}`}
                      data-testid={`button-stage-${stage.value}`}
                    >
                      {stage.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-blue-50 rounded-lg border border-blue-100 text-xs text-blue-700">
                После добавления клиент получит ссылку для регистрации в личном кабинете.
              </div>
            </div>
          ) : (
            <div className="py-4 flex flex-col items-center gap-4 text-center">
              <div className="h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center">
                <CheckCircle2 className="h-8 w-8 text-emerald-600" />
              </div>
              <div>
                <p className="font-semibold text-slate-900 text-lg">{savedClient.fullName}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Клиент успешно добавлен в систему.
                </p>
                {savedClient.email && (
                  <div className="mt-3 p-3 bg-slate-50 rounded-lg border text-xs text-slate-600">
                    <Send className="inline h-3 w-3 mr-1 text-[#0E8C8C]" />
                    Ссылка на регистрацию отправлена на <span className="font-medium">{savedClient.email}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          <DialogFooter className="gap-2">
            {!savedClient ? (
              <>
                <Button variant="outline" onClick={() => setShowAddDialog(false)}>Отмена</Button>
                <Button
                  className="bg-[#0E8C8C] hover:bg-[#0C7A7A]"
                  onClick={handleAddClient}
                  disabled={createClient.isPending}
                  data-testid="button-save-client"
                >
                  {createClient.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                  {createClient.isPending ? "Сохранение..." : "Сохранить и отправить ссылку"}
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" onClick={() => setShowAddDialog(false)}>Закрыть</Button>
                <Button className="bg-[#0E8C8C] hover:bg-[#0C7A7A]" onClick={() => { setShowAddDialog(false); setLocation(`/patients/${savedClient.id}`); }}>
                  Открыть карточку клиента →
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
