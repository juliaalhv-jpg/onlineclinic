import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Plus, Search, ShoppingBag, Pencil, Trash2, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Service {
  id: number;
  name: string;
  description: string;
  price: number;
  duration?: string;
  category: string;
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
];

const EMPTY_SERVICE: Omit<Service, "id"> = {
  name: "",
  description: "",
  price: 0,
  duration: "",
  category: "Консультации",
};

const CATEGORIES = ["Консультации", "Программы", "Обучение", "Другое"];

export default function ServicesReference() {
  const { toast } = useToast();
  const [services, setServices] = useState<Service[]>(DEFAULT_SERVICES);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingService, setEditingService] = useState<(Service & { isNew?: boolean }) | null>(null);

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

  const formatPrice = (price: number) =>
    price.toLocaleString("ru-RU") + " ₽";

  const categoryColor = (cat: string) => {
    switch (cat) {
      case "Консультации": return "bg-blue-100 text-blue-700";
      case "Программы": return "bg-emerald-100 text-emerald-700";
      case "Обучение": return "bg-amber-100 text-amber-700";
      default: return "bg-slate-100 text-slate-700";
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Справочник услуг</h1>
            <p className="text-muted-foreground">Карточки услуг и программ с содержанием и стоимостью</p>
          </div>
          <Button
            className="bg-[#0E8C8C] hover:bg-[#0C7A7A]"
            onClick={() => setEditingService({ ...EMPTY_SERVICE, id: 0, isNew: true })}
          >
            <Plus className="mr-2 h-4 w-4" /> Добавить услугу
          </Button>
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Поиск по названию или категории..."
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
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

                <Badge className={`text-[10px] ${categoryColor(service.category)}`}>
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
                      className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                        editingService.category === cat
                          ? "bg-[#0E8C8C] text-white border-[#0E8C8C]"
                          : "bg-white text-slate-600 border-slate-200 hover:border-[#0E8C8C]"
                      }`}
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
    </MainLayout>
  );
}
