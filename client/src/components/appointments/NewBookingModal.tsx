import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, Clock, ChevronDown, User, Plus, X, Loader2, ShoppingBag, Search, Check } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Client } from "@shared/schema";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";

interface CatalogService {
  id: number;
  name: string;
  description: string;
  price: number;
  duration?: string;
  category: string;
}

interface SelectedService {
  name: string;
  price: number;
  duration?: string;
}

const CATALOG_SERVICES: CatalogService[] = [
  {
    id: 1,
    name: "Кейс — 2 консультации",
    description: "Первичная консультация + контрольная консультация. Включает: сбор анамнеза, анализ биомаркеров, составление индивидуального протокола питания и нутрицевтической поддержки.",
    price: 12000,
    duration: "2 × 60 мин",
    category: "Консультации",
  },
  {
    id: 2,
    name: "Наставничество",
    description: "Сопровождение клиента в течение 3 месяцев. Неограниченные консультации, корректировка протокола, разбор анализов, поддержка в мессенджере.",
    price: 45000,
    duration: "3 месяца",
    category: "Программы",
  },
  {
    id: 3,
    name: "Обучение",
    description: "Образовательная программа по нутрицевтике и функциональному питанию. Видеоуроки, материалы, тесты.",
    price: 25000,
    duration: "6 недель",
    category: "Обучение",
  },
  {
    id: 4,
    name: "Первичная консультация",
    description: "Первичный приём. Сбор анамнеза, оценка состояния здоровья, первичные рекомендации.",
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

const CATEGORY_COLORS: Record<string, string> = {
  "Консультации": "bg-blue-100 text-blue-700",
  "Программы": "bg-emerald-100 text-emerald-700",
  "Обучение": "bg-amber-100 text-amber-700",
  "Другое": "bg-slate-100 text-slate-700",
};

interface NewBookingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function NewBookingModal({ open, onOpenChange }: NewBookingModalProps) {
  const { user } = useAuth();
  const { toast } = useToast();

  const [date, setDate] = useState<Date | undefined>(new Date());
  const [timeHour, setTimeHour] = useState("10");
  const [timeMin, setTimeMin] = useState("00");
  const [selectedClient, setSelectedClient] = useState<string>("");
  const [notes, setNotes] = useState("");
  const [comment, setComment] = useState("");
  const [source, setSource] = useState("phone");
  const [selectedServices, setSelectedServices] = useState<SelectedService[]>([]);

  const [isServicePickerOpen, setIsServicePickerOpen] = useState(false);
  const [catalogSearch, setCatalogSearch] = useState("");
  const [catalogFilter, setCatalogFilter] = useState<string>("all");

  const { data: clients = [], isLoading: isClientsLoading } = useQuery<Client[]>({
    queryKey: ["/api/clients"],
  });

  const createMutation = useMutation({
    mutationFn: async () => {
      const startDate = date ? new Date(date) : new Date();
      startDate.setHours(parseInt(timeHour), parseInt(timeMin), 0, 0);
      const endDate = new Date(startDate);
      endDate.setMinutes(endDate.getMinutes() + 60);

      const serviceName = selectedServices.length > 0
        ? selectedServices[0].name
        : "Консультация";

      const clientObj = clients.find(c => c.id === selectedClient);

      await apiRequest("POST", "/api/appointments", {
        clientId: selectedClient || "anon",
        title: serviceName + (clientObj ? ` — ${clientObj.fullName}` : ""),
        type: "consultation",
        start: startDate.toISOString(),
        end: endDate.toISOString(),
        status: "confirmed",
        price: totalPrice,
        notes: notes || null,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/appointments"] });
      toast({ title: "Запись создана", description: "Событие добавлено в календарь." });
      onOpenChange(false);
      setSelectedServices([]);
      setSelectedClient("");
      setNotes("");
      setComment("");
    },
    onError: () => {
      toast({ title: "Ошибка", description: "Не удалось создать запись", variant: "destructive" });
    },
  });

  const totalPrice = selectedServices.reduce((sum, s) => sum + s.price, 0);

  const filteredCatalog = CATALOG_SERVICES.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(catalogSearch.toLowerCase()) ||
      s.description.toLowerCase().includes(catalogSearch.toLowerCase());
    const matchesFilter = catalogFilter === "all" || s.category === catalogFilter;
    return matchesSearch && matchesFilter;
  });

  const isServiceSelected = (service: CatalogService) =>
    selectedServices.some(s => s.name === service.name);

  const toggleService = (service: CatalogService) => {
    if (isServiceSelected(service)) {
      setSelectedServices(prev => prev.filter(s => s.name !== service.name));
    } else {
      setSelectedServices(prev => [...prev, {
        name: service.name,
        price: service.price,
        duration: service.duration,
      }]);
    }
  };

  const allCategories = Array.from(new Set(CATALOG_SERVICES.map(s => s.category)));

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-5xl p-0 overflow-hidden h-[90vh] flex flex-col sm:flex-row gap-0">
          
          <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-slate-50/50">
            <div className="flex items-center justify-between">
              <DialogTitle className="text-xl font-bold">Новое бронирование</DialogTitle>
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                <span className="mr-2">↻</span> Повторять
              </Button>
            </div>

            <div className="space-y-4">
              <div className="bg-white p-4 rounded-xl border shadow-sm">
                <Label className="text-base font-semibold mb-3 block">Услуги</Label>
                {selectedServices.length > 0 && (
                  <div className="space-y-2 mb-3">
                    {selectedServices.map((service, idx) => (
                      <div key={idx} className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border">
                        <div className="flex-1 min-w-0">
                          <span className="font-medium text-sm">{service.name}</span>
                          {service.duration && (
                            <span className="text-xs text-muted-foreground ml-2">· {service.duration}</span>
                          )}
                        </div>
                        <div className="flex items-center gap-3 ml-3">
                          <span className="text-sm font-semibold text-[#0E8C8C]">
                            {service.price.toLocaleString("ru-RU")} ₽
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 text-muted-foreground hover:text-destructive"
                            onClick={() => setSelectedServices(prev => prev.filter((_, i) => i !== idx))}
                          >
                            <X className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                <Button
                  variant="outline"
                  className="w-full border-dashed border-2 py-6 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5"
                  onClick={() => setIsServicePickerOpen(true)}
                  data-testid="button-add-service"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Добавить услугу из справочника
                </Button>
              </div>

              <div className="bg-white p-4 rounded-xl border shadow-sm space-y-4">
                <div className="flex justify-between items-center">
                  <Label className="text-base font-semibold">Клиент</Label>
                  <Button variant="link" className="text-[#0E8C8C] font-semibold h-auto p-0 text-xs">СОЗДАТЬ НОВОГО</Button>
                </div>
                <Select value={selectedClient} onValueChange={setSelectedClient}>
                  <SelectTrigger className="h-12 bg-slate-50 border-0 ring-1 ring-slate-200 focus:ring-2 focus:ring-[#0E8C8C]">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <User className="h-4 w-4" />
                      <SelectValue placeholder="Не выбран (Анонимный)" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    {isClientsLoading ? (
                      <div className="flex items-center justify-center p-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                      </div>
                    ) : (
                      clients.map(client => (
                        <SelectItem key={client.id} value={client.id}>{client.fullName}</SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>
              </div>

              <div className="bg-white p-4 rounded-xl border shadow-sm">
                <Label className="text-sm text-muted-foreground font-normal mb-3 block">Примечание только для внутреннего использования</Label>
                <Textarea
                  placeholder="Напишите заметку..."
                  className="resize-none bg-slate-50 border-0 ring-1 ring-slate-200 focus:ring-2 focus:ring-[#0E8C8C] min-h-[100px]"
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="w-[350px] bg-white border-l flex flex-col shadow-xl z-10 overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <h3 className="font-bold text-lg">Итого</h3>
              
              <div className="space-y-2 text-sm">
                {selectedServices.length === 0 ? (
                  <p className="text-muted-foreground text-xs">Услуги не выбраны</p>
                ) : (
                  selectedServices.map((s, i) => (
                    <div key={i} className="flex justify-between text-muted-foreground">
                      <span className="truncate max-w-[180px]">{s.name}</span>
                      <span>{s.price.toLocaleString("ru-RU")} ₽</span>
                    </div>
                  ))
                )}
                <div className="flex justify-between font-semibold text-slate-900 pt-2 border-t">
                  <span>Итого за бронирование</span>
                  <span>{totalPrice.toLocaleString("ru-RU")} ₽</span>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border space-y-3">
                <div className="flex items-center justify-center mb-2">
                  <div className="h-10 w-10 bg-white rounded-full border flex items-center justify-center shadow-sm">
                    <Clock className="h-5 w-5 text-slate-700" />
                  </div>
                </div>
                
                <div className="text-center">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="ghost" className="font-semibold text-base hover:bg-transparent p-0 h-auto">
                        {date ? format(date, "EEE, d MMM yyyy", { locale: ru }) : "Выберите дату"}
                        <span className="mx-2">•</span>
                        <span className="text-[#0E8C8C]">{timeHour}:{timeMin}</span>
                        <ChevronDown className="ml-2 h-4 w-4 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="center">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                      />
                      <div className="flex gap-2 p-3 border-t">
                        <Select value={timeHour} onValueChange={setTimeHour}>
                          <SelectTrigger className="flex-1 h-8 text-sm">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {Array.from({ length: 13 }, (_, i) => i + 8).map(h => (
                              <SelectItem key={h} value={String(h).padStart(2, "0")}>{String(h).padStart(2, "0")}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <span className="flex items-center font-bold text-lg">:</span>
                        <Select value={timeMin} onValueChange={setTimeMin}>
                          <SelectTrigger className="flex-1 h-8 text-sm">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {["00", "15", "30", "45"].map(m => (
                              <SelectItem key={m} value={m}>{m}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </PopoverContent>
                  </Popover>

                  {selectedServices.length > 0 && (
                    <div className="mt-2 px-3 py-1 bg-blue-50 border border-blue-100 rounded-lg text-blue-700 text-xs font-medium">
                      {selectedServices[0].name}
                      {selectedServices.length > 1 && ` +${selectedServices.length - 1}`}
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Комментарий</Label>
                <Input
                  className="bg-white"
                  value={comment}
                  onChange={e => setComment(e.target.value)}
                  placeholder="Дополнительная информация..."
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Источник заказа</Label>
                <Select value={source} onValueChange={setSource}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="phone">По телефону</SelectItem>
                    <SelectItem value="site">С сайта</SelectItem>
                    <SelectItem value="recommendation">Рекомендация</SelectItem>
                    <SelectItem value="social">Соцсети</SelectItem>
                    <SelectItem value="repeat">Повторный клиент</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="pt-2">
                <div className="text-xs text-muted-foreground mb-1">Создано</div>
                <div className="font-medium text-sm">{user?.name || "Специалист"}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 px-6 py-4 border-t bg-white shrink-0">
              <Button
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold"
                onClick={() => createMutation.mutate()}
                disabled={createMutation.isPending}
                data-testid="button-save-booking"
              >
                {createMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                Сохранить
              </Button>
              <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold flex items-center justify-center gap-2">
                Оплата <span className="opacity-70">›</span>
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isServicePickerOpen} onOpenChange={setIsServicePickerOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] flex flex-col p-0">
          <DialogHeader className="px-6 pt-6 pb-4 border-b">
            <DialogTitle className="flex items-center gap-2 text-xl">
              <ShoppingBag className="h-5 w-5 text-violet-600" />
              Справочник услуг
            </DialogTitle>
            <p className="text-sm text-muted-foreground">Выберите одну или несколько услуг для записи</p>
          </DialogHeader>

          <div className="px-6 pt-4 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Поиск по названию..."
                className="pl-9"
                value={catalogSearch}
                onChange={e => setCatalogSearch(e.target.value)}
                autoFocus
                data-testid="input-service-search"
              />
            </div>

            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setCatalogFilter("all")}
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-medium border transition-all",
                  catalogFilter === "all"
                    ? "bg-[#0E8C8C] text-white border-[#0E8C8C]"
                    : "bg-white text-slate-600 border-slate-200 hover:border-[#0E8C8C]"
                )}
              >
                Все
              </button>
              {allCategories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setCatalogFilter(cat)}
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-medium border transition-all",
                    catalogFilter === cat
                      ? "bg-[#0E8C8C] text-white border-[#0E8C8C]"
                      : "bg-white text-slate-600 border-slate-200 hover:border-[#0E8C8C]"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-3 space-y-2">
            {filteredCatalog.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <ShoppingBag className="h-10 w-10 mx-auto mb-3 opacity-20" />
                <p className="text-sm">Услуги не найдены</p>
              </div>
            ) : (
              filteredCatalog.map(service => {
                const isSelected = isServiceSelected(service);
                return (
                  <button
                    key={service.id}
                    onClick={() => toggleService(service)}
                    data-testid={`service-item-${service.id}`}
                    className={cn(
                      "w-full text-left p-4 rounded-xl border transition-all hover:shadow-sm",
                      isSelected
                        ? "border-[#0E8C8C] bg-[#0E8C8C]/5 ring-1 ring-[#0E8C8C]/30"
                        : "border-slate-200 hover:border-[#0E8C8C]/40 bg-white"
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        "h-9 w-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors",
                        isSelected ? "bg-[#0E8C8C] text-white" : "bg-violet-50 text-violet-600"
                      )}>
                        {isSelected ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className={cn("font-semibold text-sm", isSelected && "text-[#0E8C8C]")}>
                            {service.name}
                          </span>
                          <span className={cn("font-bold text-sm shrink-0", isSelected ? "text-[#0E8C8C]" : "text-slate-700")}>
                            {service.price.toLocaleString("ru-RU")} ₽
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mb-1">
                          <Badge className={cn("text-[10px] shadow-none", CATEGORY_COLORS[service.category] || "bg-slate-100 text-slate-700")}>
                            {service.category}
                          </Badge>
                          {service.duration && (
                            <span className="text-[11px] text-muted-foreground">{service.duration}</span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-2">{service.description}</p>
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          <DialogFooter className="px-6 py-4 border-t bg-slate-50/80">
            <div className="flex items-center justify-between w-full">
              <div className="text-sm text-muted-foreground">
                {selectedServices.length > 0 ? (
                  <span>
                    Выбрано: <strong className="text-slate-800">{selectedServices.length}</strong> услуг ·{" "}
                    <strong className="text-[#0E8C8C]">{totalPrice.toLocaleString("ru-RU")} ₽</strong>
                  </span>
                ) : (
                  "Ничего не выбрано"
                )}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setIsServicePickerOpen(false)}>
                  Отмена
                </Button>
                <Button
                  className="bg-[#0E8C8C] hover:bg-[#0C7A7A]"
                  onClick={() => setIsServicePickerOpen(false)}
                  data-testid="button-confirm-services"
                >
                  Готово {selectedServices.length > 0 && `(${selectedServices.length})`}
                </Button>
              </div>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
