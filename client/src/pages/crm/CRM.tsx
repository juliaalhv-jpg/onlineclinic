import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { 
  Users, 
  Plus, 
  Search,
  MoreHorizontal,
  Phone,
  Calendar,
  Send,
  CreditCard,
  Link2,
  ChevronRight,
  Loader2,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import type { Client } from "@shared/schema";

const STAGES = [
  { id: "new_lead", label: "Лид", color: "bg-blue-100 text-blue-700", border: "border-t-blue-500" },
  { id: "questionnaire_in_progress", label: "На оплату", color: "bg-amber-100 text-amber-700", border: "border-t-amber-500" },
  { id: "active_client", label: "Оплачено / Клиент", color: "bg-emerald-100 text-emerald-700", border: "border-t-emerald-500" },
];

const PRODUCTS = [
  { id: "case", name: "Кейс — 2 консультации", price: 12000 },
  { id: "mentorship", name: "Наставничество", price: 45000 },
  { id: "education", name: "Обучение", price: 25000 },
];

interface LeadForm {
  fullName: string;
  phone: string;
  email: string;
  source: string;
}

interface PaymentForm {
  product: string;
  amount: string;
  partialAmount: string;
  paymentLink: string;
  note: string;
}

export default function CRM() {
  const [_, setLocation] = useLocation();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [showPaymentDialog, setShowPaymentDialog] = useState<string | null>(null);
  const [leadForm, setLeadForm] = useState<LeadForm>({ fullName: "", phone: "", email: "", source: "" });
  const [paymentForm, setPaymentForm] = useState<PaymentForm>({ product: "", amount: "", partialAmount: "", paymentLink: "", note: "" });

  const { data: clients = [], isLoading } = useQuery<Client[]>({
    queryKey: ["/api/clients"],
  });

  const getClientsByStage = (stageId: string) =>
    clients.filter(c =>
      c.crmStage === stageId &&
      (c.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
       c.email.toLowerCase().includes(searchTerm.toLowerCase()))
    );

  const handleAddLead = () => {
    if (!leadForm.fullName || !leadForm.phone) {
      toast({ title: "Ошибка", description: "Введите имя и телефон", variant: "destructive" });
      return;
    }
    toast({ title: "Лид добавлен", description: `${leadForm.fullName} добавлен в воронку` });
    setLeadForm({ fullName: "", phone: "", email: "", source: "" });
    setShowLeadForm(false);
  };

  const handleAcceptToWork = (client: Client) => {
    toast({
      title: "Приглашение отправлено",
      description: `Ссылка на регистрацию отправлена ${client.fullName} на email и телефон`,
    });
  };

  const handleSendPaymentLink = () => {
    const product = PRODUCTS.find(p => p.id === paymentForm.product);
    toast({
      title: "Ссылка на оплату отправлена",
      description: `«${product?.name}» — ${Number(paymentForm.amount).toLocaleString("ru-RU")} ₽`,
    });
    setShowPaymentDialog(null);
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
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">CRM</h1>
            <p className="text-slate-500 mt-1">Управление потоком клиентов и продажами</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
              <Input
                type="search"
                placeholder="Поиск..."
                className="pl-9 bg-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button className="bg-[#0E8C8C] hover:bg-[#0C7A7A]" onClick={() => setShowLeadForm(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Запись лида
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-200px)] overflow-x-auto pb-4">
          {STAGES.map((stage) => {
            const stageClients = getClientsByStage(stage.id);
            return (
              <div key={stage.id} className={`flex flex-col h-full bg-slate-50/50 rounded-xl border border-slate-200/60 border-t-4 ${stage.border} p-4`}>
                <div className="flex items-center justify-between mb-4 px-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-900">{stage.label}</h3>
                    <Badge variant="secondary" className="bg-white border-slate-200">
                      {stageClients.length}
                    </Badge>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>

                <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                  {stageClients.map((client) => (
                    <Card key={client.id} className="shadow-sm hover:shadow-md transition-shadow border-slate-200">
                      <CardContent className="p-4 space-y-3">
                        <div className="flex items-start justify-between">
                          <div
                            className="flex items-center gap-3 cursor-pointer"
                            onClick={() => setLocation(`/patients/${client.id}`)}
                          >
                            <Avatar className="h-9 w-9 border border-slate-100">
                              <AvatarImage src={client.avatar || undefined} />
                              <AvatarFallback>{client.fullName[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-sm text-slate-900 leading-none mb-1 hover:text-[#0E8C8C]">{client.fullName}</p>
                              <p className="text-xs text-slate-500">{client.email}</p>
                            </div>
                          </div>
                          <ChevronRight className="h-4 w-4 text-slate-300 shrink-0 mt-1" />
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="bg-slate-50 p-2 rounded border border-slate-100 flex items-center gap-2 text-slate-600">
                            <Phone className="h-3 w-3 shrink-0" />
                            <span className="truncate">{client.phone}</span>
                          </div>
                          <div className="bg-slate-50 p-2 rounded border border-slate-100 flex items-center gap-2 text-slate-600">
                            <Calendar className="h-3 w-3 shrink-0" />
                            <span>{client.lastVisit ? new Date(client.lastVisit).toLocaleDateString("ru-RU") : "—"}</span>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          {stage.id === "new_lead" && (
                            <Button
                              size="sm"
                              className="flex-1 text-xs h-8 bg-[#0E8C8C] hover:bg-[#0C7A7A] text-white"
                              onClick={() => handleAcceptToWork(client)}
                            >
                              <Send className="h-3 w-3 mr-1" /> Принять в работу
                            </Button>
                          )}
                          {stage.id === "questionnaire_in_progress" && (
                            <Button
                              size="sm"
                              variant="outline"
                              className="flex-1 text-xs h-8 border-amber-300 text-amber-700 hover:bg-amber-50"
                              onClick={() => {
                                setPaymentForm({ product: "", amount: "", partialAmount: "", paymentLink: "", note: "" });
                                setShowPaymentDialog(client.id);
                              }}
                            >
                              <CreditCard className="h-3 w-3 mr-1" /> Оплата
                            </Button>
                          )}
                          {stage.id === "active_client" && (
                            <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 text-[10px]">
                              Активный клиент
                            </Badge>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                  {stageClients.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-32 text-slate-400 text-sm border-2 border-dashed border-slate-200 rounded-lg">
                      <Users className="h-8 w-8 mb-2 opacity-20" />
                      Нет клиентов
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Dialog open={showLeadForm} onOpenChange={setShowLeadForm}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5 text-[#0E8C8C]" /> Запись лида
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>ФИО *</Label>
              <Input
                placeholder="Иванова Анна Сергеевна"
                value={leadForm.fullName}
                onChange={(e) => setLeadForm({ ...leadForm, fullName: e.target.value })}
                autoComplete="off"
              />
            </div>
            <div className="space-y-2">
              <Label>Телефон *</Label>
              <Input
                type="tel"
                placeholder="+7 (999) 000-00-00"
                value={leadForm.phone}
                onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                autoComplete="off"
              />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                type="email"
                placeholder="client@email.ru"
                value={leadForm.email}
                onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                autoComplete="off"
              />
            </div>
            <div className="space-y-2">
              <Label>Источник</Label>
              <Input
                placeholder="Откуда узнал(а)?"
                value={leadForm.source}
                onChange={(e) => setLeadForm({ ...leadForm, source: e.target.value })}
              />
            </div>
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-100 text-xs text-blue-700">
              После нажатия «Принять в работу» на странице лида будет отправлена ссылка для регистрации в личном кабинете на email и телефон.
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowLeadForm(false)}>Отмена</Button>
            <Button onClick={handleAddLead} className="bg-[#0E8C8C] hover:bg-[#0C7A7A]">Добавить в воронку</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!showPaymentDialog} onOpenChange={(open) => !open && setShowPaymentDialog(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-amber-600" /> Оплата
            </DialogTitle>
          </DialogHeader>
          <Tabs defaultValue="full">
            <TabsList className="w-full">
              <TabsTrigger value="full" className="flex-1">Полная оплата</TabsTrigger>
              <TabsTrigger value="partial" className="flex-1">Частичная</TabsTrigger>
              <TabsTrigger value="link" className="flex-1">Ссылка</TabsTrigger>
            </TabsList>

            <TabsContent value="full" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Продукт / услуга</Label>
                <Select value={paymentForm.product} onValueChange={(v) => {
                  const product = PRODUCTS.find(p => p.id === v);
                  setPaymentForm({ ...paymentForm, product: v, amount: String(product?.price || "") });
                }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Выберите продукт..." />
                  </SelectTrigger>
                  <SelectContent>
                    {PRODUCTS.map(p => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.name} — {p.price.toLocaleString("ru-RU")} ₽
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Сумма, ₽</Label>
                <Input
                  type="number"
                  value={paymentForm.amount}
                  onChange={(e) => setPaymentForm({ ...paymentForm, amount: e.target.value })}
                  placeholder="0"
                />
              </div>
              <div className="space-y-2">
                <Label>Примечание</Label>
                <Input
                  value={paymentForm.note}
                  onChange={(e) => setPaymentForm({ ...paymentForm, note: e.target.value })}
                  placeholder="Необязательно"
                />
              </div>
              <Button className="w-full bg-[#0E8C8C] hover:bg-[#0C7A7A]" onClick={handleSendPaymentLink}>
                <Send className="h-4 w-4 mr-2" /> Отправить ссылку на оплату
              </Button>
            </TabsContent>

            <TabsContent value="partial" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Продукт / услуга</Label>
                <Select value={paymentForm.product} onValueChange={(v) => {
                  const product = PRODUCTS.find(p => p.id === v);
                  setPaymentForm({ ...paymentForm, product: v, amount: String(product?.price || "") });
                }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Выберите продукт..." />
                  </SelectTrigger>
                  <SelectContent>
                    {PRODUCTS.map(p => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.name} — {p.price.toLocaleString("ru-RU")} ₽
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Полная стоимость, ₽</Label>
                  <Input type="number" value={paymentForm.amount} onChange={(e) => setPaymentForm({ ...paymentForm, amount: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Сейчас к оплате, ₽</Label>
                  <Input type="number" value={paymentForm.partialAmount} onChange={(e) => setPaymentForm({ ...paymentForm, partialAmount: e.target.value })} placeholder="0" />
                </div>
              </div>
              <Button className="w-full bg-amber-500 hover:bg-amber-600" onClick={handleSendPaymentLink}>
                <Send className="h-4 w-4 mr-2" /> Отправить частичную оплату
              </Button>
            </TabsContent>

            <TabsContent value="link" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Ссылка на оплату</Label>
                <div className="flex gap-2">
                  <Input
                    value={paymentForm.paymentLink}
                    onChange={(e) => setPaymentForm({ ...paymentForm, paymentLink: e.target.value })}
                    placeholder="https://pay.example.ru/..."
                  />
                  <Button variant="outline" size="icon" onClick={() => {
                    toast({ title: "Ссылка скопирована" });
                  }}>
                    <Link2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Информация по оплате</Label>
                <Input
                  value={paymentForm.note}
                  onChange={(e) => setPaymentForm({ ...paymentForm, note: e.target.value })}
                  placeholder="Реквизиты, пояснения..."
                />
              </div>
              <Button className="w-full bg-[#0E8C8C] hover:bg-[#0C7A7A]" onClick={handleSendPaymentLink}>
                <Send className="h-4 w-4 mr-2" /> Отправить клиенту
              </Button>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
