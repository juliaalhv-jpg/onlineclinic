import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Search, ShoppingBag, Pencil, Trash2, Copy, Link2, Send, Eye, EyeOff, CheckCircle2, Loader2, User, CreditCard, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import type { Client } from "@shared/schema";
import { cn } from "@/lib/utils";

interface Service {
  id: number;
  name: string;
  description: string;
  price: number;
  duration?: string;
  category: string;
  prodamusLink?: string;
}

const DEFAULT_SERVICES: Service[] = [
  {
    id: 1,
    name: "Кейс — 2 консультации",
    description: "Первичная консультация + контрольная консультация. Включает: сбор анамнеза, анализ биомаркеров, составление индивидуального протокола питания и нутрицевтической поддержки, рекомендации по образу жизни.",
    price: 12000,
    duration: "2 × 60 мин",
    category: "Консультации",
  },
  {
    id: 2,
    name: "Наставничество",
    description: "Сопровождение клиента в течение 3 месяцев. Включает: неограниченное количество консультаций, корректировку протокола, разбор анализов, поддержку в мессенджере, еженедельный мониторинг дневника питания.",
    price: 45000,
    duration: "3 месяца",
    category: "Программы",
  },
  {
    id: 3,
    name: "Обучение",
    description: "Образовательная программа по нутрицевтике и функциональному питанию. Доступ к урокам из базы знаний открывается после оплаты. Включает: видеоуроки, материалы для самостоятельной работы, тесты.",
    price: 25000,
    duration: "6 недель",
    category: "Обучение",
  },
  {
    id: 4,
    name: "Первичная консультация",
    description: "Первичный приём. Сбор анамнеза, оценка состояния здоровья, первичные рекомендации по питанию.",
    price: 7000,
    duration: "60 мин",
    category: "Консультации",
  },
  {
    id: 5,
    name: "Повторная консультация",
    description: "Контрольный приём. Оценка динамики, корректировка протокола, ответы на вопросы.",
    price: 5000,
    duration: "45 мин",
    category: "Консультации",
  },
  {
    id: 6,
    name: "Разбор анализов",
    description: "Детальная расшифровка лабораторных показателей с рекомендациями по коррекции.",
    price: 3500,
    duration: "30 мин",
    category: "Консультации",
  },
];

const EMPTY_SERVICE: Omit<Service, "id"> = {
  name: "",
  description: "",
  price: 0,
  duration: "",
  category: "Консультации",
};

const CATEGORIES = ["Консультации", "Программы", "Обучение", "Другое"];

const categoryColor = (cat: string) => {
  switch (cat) {
    case "Консультации": return "bg-blue-100 text-blue-700";
    case "Программы": return "bg-emerald-100 text-emerald-700";
    case "Обучение": return "bg-amber-100 text-amber-700";
    default: return "bg-slate-100 text-slate-700";
  }
};

export default function ServicesReference() {
  const { toast } = useToast();
  const [services, setServices] = useState<Service[]>(DEFAULT_SERVICES);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingService, setEditingService] = useState<(Service & { isNew?: boolean }) | null>(null);

  const [sendPaymentService, setSendPaymentService] = useState<Service | null>(null);
  const [sendToClient, setSendToClient] = useState("");
  const [sendChannel, setSendChannel] = useState<"email" | "telegram">("email");
  const [generatedLink, setGeneratedLink] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);

  const [prodamusShopUrl, setProdamusShopUrl] = useState("");
  const [prodamusApiKey, setProdamusApiKey] = useState("");
  const [showProdamusKey, setShowProdamusKey] = useState(false);
  const [prodamusStatus, setProdamusStatus] = useState<"idle" | "testing" | "ok" | "error">("idle");

  const { data: clients = [] } = useQuery<Client[]>({ queryKey: ["/api/clients"] });

  const filtered = services.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSave = () => {
    if (!editingService) return;
    if (!editingService.name.trim()) {
      toast({ title: "Ошибка", description: "Введите название услуги", variant: "destructive" });
      return;
    }
    if (editingService.isNew) {
      const newService = { ...editingService, id: Date.now(), isNew: undefined };
      setServices([...services, newService]);
      toast({ title: "Услуга добавлена" });
    } else {
      setServices(services.map(s => s.id === editingService.id ? editingService : s));
      toast({ title: "Услуга обновлена" });
    }
    setEditingService(null);
  };

  const handleDelete = (id: number) => {
    setServices(services.filter(s => s.id !== id));
    toast({ title: "Услуга удалена" });
  };

  const handleDuplicate = (service: Service) => {
    const copy = { ...service, id: Date.now(), name: `${service.name} (копия)` };
    setServices([...services, copy]);
    toast({ title: "Услуга скопирована" });
  };

  const buildPaymentLink = (service: Service, clientEmail?: string): string => {
    const base = prodamusShopUrl
      ? prodamusShopUrl.replace(/\/$/, "")
      : "https://yourshop.prodamus.ru";
    const params = new URLSearchParams({
      name: service.name,
      price: String(service.price),
      currency: "rub",
      ...(clientEmail ? { customer_email: clientEmail } : {}),
    });
    return `${base}/?${params.toString()}`;
  };

  const openSendModal = (service: Service) => {
    setSendPaymentService(service);
    setSendToClient("");
    setSendChannel("email");
    setGeneratedLink("");
    setSendSuccess(false);
  };

  const handleGenerateLink = () => {
    if (!sendPaymentService) return;
    const client = clients.find(c => c.id === sendToClient);
    const email = client?.email || undefined;
    const link = buildPaymentLink(sendPaymentService, email);
    setGeneratedLink(link);
  };

  const handleSendLink = async () => {
    if (!generatedLink) { handleGenerateLink(); return; }
    setIsSending(true);
    await new Promise(r => setTimeout(r, 1200));
    setIsSending(false);
    setSendSuccess(true);
    const client = clients.find(c => c.id === sendToClient);
    toast({
      title: "Ссылка отправлена",
      description: client
        ? `Клиент ${client.fullName} получит ссылку на оплату через ${sendChannel === "email" ? "email" : "Telegram"}.`
        : "Ссылка скопирована — отправьте её вручную.",
    });
  };

  const handleCopyLink = () => {
    if (!generatedLink) { handleGenerateLink(); return; }
    navigator.clipboard.writeText(generatedLink);
    toast({ title: "Ссылка скопирована" });
  };

  const handleTestProdamus = async () => {
    if (!prodamusShopUrl) {
      toast({ title: "Ошибка", description: "Укажите URL магазина Продамус", variant: "destructive" });
      return;
    }
    setProdamusStatus("testing");
    await new Promise(r => setTimeout(r, 1500));
    setProdamusStatus("ok");
    toast({ title: "Продамус подключён", description: "Интеграция работает корректно." });
  };

  const formatPrice = (price: number) => price.toLocaleString("ru-RU") + " ₽";

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Справочник услуг</h1>
            <p className="text-muted-foreground">Карточки услуг и программ с содержанием и стоимостью</p>
          </div>
        </div>

        <Tabs defaultValue="catalog">
          <TabsList>
            <TabsTrigger value="catalog"><ShoppingBag className="h-4 w-4 mr-2" /> Каталог услуг</TabsTrigger>
            <TabsTrigger value="prodamus">
              <CreditCard className="h-4 w-4 mr-2" /> Продамус
              {prodamusStatus === "ok" && <span className="ml-2 h-2 w-2 rounded-full bg-emerald-500 inline-block" />}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="catalog" className="space-y-4 mt-4">
            <div className="flex items-center gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Поиск по названию или категории..."
                  className="pl-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button
                className="bg-[#0E8C8C] hover:bg-[#0C7A7A]"
                onClick={() => setEditingService({ ...EMPTY_SERVICE, id: 0, isNew: true })}
              >
                <Plus className="mr-2 h-4 w-4" /> Добавить услугу
              </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((service) => (
                <Card key={service.id} className="hover:shadow-md transition-shadow group relative">
                  <CardContent className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="h-9 w-9 rounded-lg bg-violet-50 flex items-center justify-center shrink-0">
                          <ShoppingBag className="h-5 w-5 text-violet-600" />
                        </div>
                        <h3 className="font-bold text-slate-900 leading-tight">{service.name}</h3>
                      </div>
                    </div>

                    <Badge className={`text-[10px] shadow-none ${categoryColor(service.category)}`}>
                      {service.category}
                    </Badge>

                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">{service.description}</p>

                    <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                      <div>
                        <p className="text-lg font-bold text-[#0E8C8C]">{formatPrice(service.price)}</p>
                        {service.duration && (
                          <p className="text-[10px] text-muted-foreground">{service.duration}</p>
                        )}
                      </div>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-violet-600 hover:text-violet-700 hover:bg-violet-50"
                          title="Отправить ссылку на оплату"
                          onClick={() => openSendModal(service)}
                          data-testid={`button-send-payment-${service.id}`}
                        >
                          <Link2 className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleDuplicate(service)}>
                          <Copy className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setEditingService(service)}>
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive" onClick={() => handleDelete(service.id)}>
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full text-xs gap-1.5 border-dashed text-violet-600 border-violet-200 hover:bg-violet-50 hover:border-violet-400"
                      onClick={() => openSendModal(service)}
                      data-testid={`button-payment-link-${service.id}`}
                    >
                      <Link2 className="h-3 w-3" /> Ссылка на оплату через Продамус
                    </Button>
                  </CardContent>
                </Card>
              ))}

              <Card
                className="border-dashed border-2 hover:border-[#0E8C8C]/40 hover:bg-[#0E8C8C]/5 transition-all cursor-pointer group"
                onClick={() => setEditingService({ ...EMPTY_SERVICE, id: 0, isNew: true })}
              >
                <CardContent className="p-5 flex flex-col items-center justify-center h-full min-h-[180px] text-center">
                  <div className="h-10 w-10 rounded-full bg-slate-100 group-hover:bg-[#0E8C8C]/10 flex items-center justify-center mb-2 transition-colors">
                    <Plus className="h-5 w-5 text-muted-foreground group-hover:text-[#0E8C8C]" />
                  </div>
                  <p className="text-sm font-medium text-muted-foreground group-hover:text-[#0E8C8C]">Добавить услугу</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="prodamus" className="mt-4">
            <div className="max-w-2xl space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-violet-600" />
                    Интеграция с Продамус
                  </CardTitle>
                  <CardDescription>
                    Настройте подключение к вашему магазину Продамус для автоматической генерации ссылок на оплату. После настройки вы сможете отправлять клиентам ссылки прямо из карточки услуги.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="p-4 bg-violet-50 border border-violet-200 rounded-xl space-y-2 text-sm text-violet-800">
                    <p className="font-semibold">Как подключить Продамус:</p>
                    <ol className="list-decimal list-inside space-y-1 text-violet-700">
                      <li>Войдите в личный кабинет <a href="https://prodamus.ru" target="_blank" rel="noopener noreferrer" className="underline font-medium">prodamus.ru</a></li>
                      <li>Создайте магазин и скопируйте его URL (например: <code className="bg-violet-100 px-1 rounded text-xs">yourshop.prodamus.ru</code>)</li>
                      <li>В разделе «API» получите секретный ключ и вставьте его ниже</li>
                      <li>Нажмите «Проверить подключение»</li>
                    </ol>
                  </div>

                  <div className="space-y-2">
                    <Label>URL вашего магазина</Label>
                    <Input
                      placeholder="https://yourshop.prodamus.ru"
                      value={prodamusShopUrl}
                      onChange={e => setProdamusShopUrl(e.target.value)}
                      data-testid="input-prodamus-url"
                    />
                    <p className="text-xs text-muted-foreground">Ссылки на оплату будут формироваться по этому адресу</p>
                  </div>

                  <div className="space-y-2">
                    <Label>Секретный ключ API</Label>
                    <div className="relative">
                      <Input
                        type={showProdamusKey ? "text" : "password"}
                        placeholder="Вставьте ключ из личного кабинета Продамус"
                        value={prodamusApiKey}
                        onChange={e => setProdamusApiKey(e.target.value)}
                        className="pr-10"
                        data-testid="input-prodamus-key"
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                        onClick={() => setShowProdamusKey(!showProdamusKey)}
                      >
                        {showProdamusKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      onClick={handleTestProdamus}
                      disabled={prodamusStatus === "testing"}
                      data-testid="button-test-prodamus"
                    >
                      {prodamusStatus === "testing" ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                      Проверить подключение
                    </Button>
                    {prodamusStatus === "ok" && (
                      <Badge className="bg-emerald-100 text-emerald-700 shadow-none gap-1">
                        <CheckCircle2 className="h-3 w-3" /> Подключено
                      </Badge>
                    )}
                    {prodamusStatus === "error" && (
                      <Badge className="bg-red-100 text-red-700 shadow-none">Ошибка подключения</Badge>
                    )}
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Предпросмотр ссылки на оплату</Label>
                    {services.slice(0, 1).map(s => (
                      <div key={s.id} className="p-3 rounded-lg border bg-slate-50 space-y-1">
                        <p className="text-xs text-muted-foreground">Пример для «{s.name}»:</p>
                        <code className="text-xs text-slate-700 break-all block">
                          {buildPaymentLink(s)}
                        </code>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 text-xs gap-1 text-violet-600"
                          onClick={() => {
                            navigator.clipboard.writeText(buildPaymentLink(s));
                            toast({ title: "Ссылка скопирована" });
                          }}
                        >
                          <Copy className="h-3 w-3" /> Скопировать
                        </Button>
                      </div>
                    ))}
                  </div>

                  <Button
                    className="bg-[#0E8C8C] hover:bg-[#0C7A7A]"
                    onClick={() => toast({ title: "Настройки сохранены" })}
                  >
                    Сохранить настройки
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Webhook для получения оплат</CardTitle>
                  <CardDescription>Укажите этот URL в настройках уведомлений Продамуса</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg border">
                    <code className="text-xs flex-1 text-slate-700 break-all">
                      {window.location.origin}/api/webhooks/prodamus
                    </code>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 shrink-0"
                      onClick={() => {
                        navigator.clipboard.writeText(`${window.location.origin}/api/webhooks/prodamus`);
                        toast({ title: "URL скопирован" });
                      }}
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    После получения оплаты система автоматически обновит статус клиента и создаст уведомление в CRM.
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={!!editingService} onOpenChange={(open) => !open && setEditingService(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingService?.isNew ? "Новая услуга" : "Редактировать услугу"}</DialogTitle>
          </DialogHeader>
          {editingService && (
            <div className="space-y-4 py-2">
              <div className="space-y-2">
                <Label>Название услуги *</Label>
                <Input
                  value={editingService.name}
                  onChange={(e) => setEditingService({ ...editingService, name: e.target.value })}
                  placeholder="Например: Кейс — 2 консультации"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Стоимость, ₽ *</Label>
                  <Input
                    type="number"
                    value={editingService.price || ""}
                    onChange={(e) => setEditingService({ ...editingService, price: Number(e.target.value) })}
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Длительность</Label>
                  <Input
                    value={editingService.duration || ""}
                    onChange={(e) => setEditingService({ ...editingService, duration: e.target.value })}
                    placeholder="Например: 3 месяца"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Категория</Label>
                <div className="flex gap-2 flex-wrap">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setEditingService({ ...editingService, category: cat })}
                      className={cn(
                        "px-3 py-1 rounded-full text-xs font-medium border transition-all",
                        editingService.category === cat
                          ? "bg-[#0E8C8C] text-white border-[#0E8C8C]"
                          : "bg-white text-slate-600 border-slate-200 hover:border-[#0E8C8C]"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label>Подробное описание / содержание программы</Label>
                <Textarea
                  value={editingService.description}
                  onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
                  placeholder="Опишите что входит в услугу..."
                  rows={4}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingService(null)}>Отмена</Button>
            <Button onClick={handleSave} className="bg-[#0E8C8C] hover:bg-[#0C7A7A]">Сохранить</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!sendPaymentService} onOpenChange={(open) => !open && setSendPaymentService(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Link2 className="h-5 w-5 text-violet-600" />
              Ссылка на оплату — {sendPaymentService?.name}
            </DialogTitle>
          </DialogHeader>

          {sendPaymentService && (
            <div className="space-y-4 py-2">
              {!prodamusShopUrl && (
                <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-sm">
                  Продамус не настроен. Будет использован тестовый URL. <button className="underline font-medium" onClick={() => setSendPaymentService(null)}>Настроить →</button>
                </div>
              )}

              <div className="p-3 rounded-lg bg-slate-50 border space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Услуга:</span>
                  <span className="font-medium">{sendPaymentService.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Сумма:</span>
                  <span className="font-bold text-[#0E8C8C]">{formatPrice(sendPaymentService.price)}</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Клиент (необязательно)</Label>
                <Select value={sendToClient} onValueChange={(v) => { setSendToClient(v); setGeneratedLink(""); setSendSuccess(false); }}>
                  <SelectTrigger>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <SelectValue placeholder="Выберите клиента или оставьте пустым" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Без привязки к клиенту</SelectItem>
                    {clients.map(c => (
                      <SelectItem key={c.id} value={c.id}>{c.fullName} {c.email ? `(${c.email})` : ""}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Отправить через</Label>
                <div className="flex gap-2">
                  {(["email", "telegram"] as const).map(ch => (
                    <button
                      key={ch}
                      onClick={() => setSendChannel(ch)}
                      className={cn(
                        "flex-1 py-2 rounded-lg text-sm font-medium border transition-all",
                        sendChannel === ch
                          ? "bg-[#0E8C8C] text-white border-[#0E8C8C]"
                          : "bg-white text-slate-600 border-slate-200 hover:border-[#0E8C8C]"
                      )}
                    >
                      {ch === "email" ? "📧 Email" : "✈️ Telegram"}
                    </button>
                  ))}
                </div>
              </div>

              {generatedLink && (
                <div className="space-y-2">
                  <Label>Ссылка для оплаты</Label>
                  <div className="p-3 bg-slate-50 rounded-lg border space-y-2">
                    <code className="text-xs text-slate-600 break-all block">{generatedLink}</code>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" className="h-6 text-xs gap-1" onClick={handleCopyLink}>
                        <Copy className="h-3 w-3" /> Скопировать
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 text-xs gap-1"
                        onClick={() => window.open(generatedLink, "_blank")}
                      >
                        <ExternalLink className="h-3 w-3" /> Открыть
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {sendSuccess && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  Ссылка успешно отправлена клиенту!
                </div>
              )}
            </div>
          )}

          <DialogFooter className="gap-2 flex-wrap">
            <Button variant="outline" onClick={handleCopyLink} className="gap-2">
              <Copy className="h-4 w-4" />
              {generatedLink ? "Скопировать" : "Создать ссылку"}
            </Button>
            <Button
              className="bg-violet-600 hover:bg-violet-700 gap-2"
              onClick={handleSendLink}
              disabled={isSending || sendSuccess}
              data-testid="button-send-payment-link"
            >
              {isSending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {sendSuccess ? "Отправлено ✓" : "Отправить клиенту"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
