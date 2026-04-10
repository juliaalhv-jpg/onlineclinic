import { useState } from "react";
import { Link } from "wouter";
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  Plus,
  ArrowUpDown,
  Loader2,
  Send,
  UserPlus
} from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import type { Client } from "@shared/schema";

interface AddClientForm {
  fullName: string;
  phone: string;
  email: string;
  birthDate: string;
  address: string;
  crmStage: string;
}

export default function ClientsList() {
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [addForm, setAddForm] = useState<AddClientForm>({ fullName: "", phone: "", email: "", birthDate: "", address: "", crmStage: "new_lead" });
  const [inviteSent, setInviteSent] = useState(false);

  const { data: clients = [], isLoading } = useQuery<Client[]>({
    queryKey: ["/api/clients"],
  });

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
          <Button className="shadow-lg shadow-primary/20 bg-[#0E8C8C] hover:bg-[#0C7A7A]" onClick={() => { setShowAddDialog(true); setInviteSent(false); }}>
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
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[300px]">Клиент</TableHead>
                    <TableHead>Статус</TableHead>
                    <TableHead>Диагноз</TableHead>
                    <TableHead>Комплаенс</TableHead>
                    <TableHead>Последний визит</TableHead>
                    <TableHead className="text-right">Действия</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredClients.map((client) => (
                    <TableRow key={client.id} className="group cursor-pointer hover:bg-muted/30">
                      <TableCell className="font-medium">
                        <Link href={`/patients/${client.id}`}>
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
                        </Link>
                      </TableCell>
                      <TableCell>
                        <Badge variant={client.status === 'new' ? 'default' : 'secondary'}>
                          {client.status === 'new' ? 'Новый' : 
                           client.status === 'active' ? 'Активен' : 'Архив'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {client.diagnosis.map((d, i) => (
                            <span key={i} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-700">
                              {d}
                            </span>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-16 bg-muted rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${
                                client.compliance > 80 ? "bg-emerald-500" : 
                                client.compliance < 50 ? "bg-destructive" : "bg-amber-500"
                              }`} 
                              style={{ width: `${client.compliance}%` }}
                            />
                          </div>
                          <span className="text-xs font-medium">{client.compliance}%</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {client.lastVisit}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Действия</DropdownMenuLabel>
                            <DropdownMenuItem asChild>
                              <Link href={`/patients/${client.id}`}>Открыть карту</Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem>Создать протокол</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive">Архивировать</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>

      <Dialog open={showAddDialog} onOpenChange={(open) => { setShowAddDialog(open); if (!open) setInviteSent(false); }}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-[#0E8C8C]" /> Добавить клиента
            </DialogTitle>
          </DialogHeader>
          {!inviteSent ? (
            <div className="space-y-4 py-2">
              <div className="space-y-2">
                <Label>ФИО *</Label>
                <Input placeholder="Иванова Анна Сергеевна" value={addForm.fullName} onChange={(e) => setAddForm({ ...addForm, fullName: e.target.value })} autoComplete="off" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Телефон *</Label>
                  <Input type="tel" placeholder="+7 (999) 000-00-00" value={addForm.phone} onChange={(e) => setAddForm({ ...addForm, phone: e.target.value })} autoComplete="off" />
                </div>
                <div className="space-y-2">
                  <Label>Дата рождения</Label>
                  <Input type="date" value={addForm.birthDate} onChange={(e) => setAddForm({ ...addForm, birthDate: e.target.value })} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" placeholder="client@email.ru" value={addForm.email} onChange={(e) => setAddForm({ ...addForm, email: e.target.value })} autoComplete="off" />
              </div>
              <div className="space-y-2">
                <Label>Адрес</Label>
                <Input placeholder="г. Москва..." value={addForm.address} onChange={(e) => setAddForm({ ...addForm, address: e.target.value })} autoComplete="off" />
              </div>
              <div className="p-3 bg-amber-50 rounded-lg border border-amber-100 text-xs text-amber-700">
                После сохранения клиент получит ссылку для регистрации в личном кабинете на email и телефон. ФИО, телефон и адрес будут заблокированы для изменения — клиент может только запросить корректировку через администратора.
              </div>
            </div>
          ) : (
            <div className="py-6 flex flex-col items-center gap-4 text-center">
              <div className="h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center">
                <Send className="h-8 w-8 text-emerald-600" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Приглашение отправлено!</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Ссылка на регистрацию отправлена <span className="font-medium">{addForm.fullName}</span> на телефон {addForm.phone}{addForm.email ? ` и email ${addForm.email}` : ""}.
                </p>
              </div>
              <p className="text-xs text-slate-400">Клиент появится в списке после завершения регистрации</p>
            </div>
          )}
          <DialogFooter>
            {!inviteSent ? (
              <>
                <Button variant="outline" onClick={() => setShowAddDialog(false)}>Отмена</Button>
                <Button
                  className="bg-[#0E8C8C] hover:bg-[#0C7A7A]"
                  onClick={() => {
                    if (!addForm.fullName || !addForm.phone) {
                      toast({ title: "Ошибка", description: "Заполните ФИО и телефон", variant: "destructive" });
                      return;
                    }
                    setInviteSent(true);
                    toast({ title: "Клиент добавлен", description: "Ссылка отправлена на телефон и email" });
                  }}
                >
                  <Send className="mr-2 h-4 w-4" /> Сохранить и отправить ссылку
                </Button>
              </>
            ) : (
              <Button className="bg-[#0E8C8C] hover:bg-[#0C7A7A]" onClick={() => setShowAddDialog(false)}>Закрыть</Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
