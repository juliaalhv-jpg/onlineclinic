import { useState } from "react";
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Upload, 
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Pill,
  Save,
  Trash2
} from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

const SUPPLEMENTS_DB = [
  { id: 1, name: "Magnesium Glycinate", active: "Magnesium", brand: "Pure Encapsulations", form: "Capsules", status: "Active", updated: "2024-02-01", dosage: "120 mg", ingredients: [{name: "Magnesium (as magnesium glycinate)", amount: "120 mg"}] },
  { id: 2, name: "Vitamin D3 + K2", active: "D3, K2", brand: "Thorne", form: "Liquid", status: "Active", updated: "2024-01-28", dosage: "1000 IU / 200 mcg", ingredients: [{name: "Vitamin D3", amount: "1000 IU"}, {name: "Vitamin K2 (MK-4)", amount: "200 mcg"}] },
  { id: 3, name: "Berberine 500mg", active: "Berberine HCL", brand: "Life Extension", form: "Capsules", status: "Active", updated: "2024-02-05", dosage: "500 mg", ingredients: [{name: "Berberine HCl", amount: "500 mg"}] },
  { id: 4, name: "Omega-3 Platinum", active: "EPA/DHA", brand: "Nordic Naturals", form: "Softgels", status: "Draft", updated: "2024-02-03", dosage: "1100 mg Omega-3", ingredients: [{name: "EPA", amount: "745 mg"}, {name: "DHA", amount: "500 mg"}] },
  { id: 5, name: "Zinc Picolinate", active: "Zinc", brand: "Now Foods", form: "Tablets", status: "Active", updated: "2024-01-15", dosage: "50 mg", ingredients: [{name: "Zinc (as Zinc Picolinate)", amount: "50 mg"}] },
];

export default function ReferenceSupplements() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [editingItem, setEditingItem] = useState<any>(null);
  const [items, setItems] = useState(SUPPLEMENTS_DB);

  const handleAction = (action: string) => {
    toast({
      title: action,
      description: "Функция выполняется (симуляция).",
    });
  };

  const handleEdit = (item: any) => {
    setEditingItem({ 
        ...item,
        ingredients: item.ingredients || []
    });
  };

  const handleSave = () => {
    if (editingItem) {
        setItems(items.map(i => i.id === editingItem.id ? editingItem : i));
        toast({ title: "БАД обновлен" });
        setEditingItem(null);
    }
  };

  const filteredItems = items.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.active.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">БАД (Нутрицевтики)</h1>
            <p className="text-muted-foreground">Единый справочник препаратов и добавок клиники</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => handleAction("Импорт из Excel")}>
              <Upload className="mr-2 h-4 w-4" /> Импорт
            </Button>
            <Button variant="outline" onClick={() => handleAction("Экспорт в Excel")}>
              <Download className="mr-2 h-4 w-4" /> Экспорт
            </Button>
            <Button onClick={() => setEditingItem({ id: Math.random(), name: "", brand: "", form: "", status: "Draft", ingredients: [] })}>
              <Plus className="mr-2 h-4 w-4" /> Добавить
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader className="border-b bg-muted/5">
            <div className="flex flex-col md:flex-row gap-4 justify-between">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Поиск по названию, бренду, веществу..." 
                  className="pl-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" /> Фильтры
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[300px]">Название</TableHead>
                  <TableHead>Бренд</TableHead>
                  <TableHead>Вещество</TableHead>
                  <TableHead>Форма</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead>Обновлено</TableHead>
                  <TableHead className="text-right"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredItems.map((item) => (
                  <TableRow key={item.id} className="hover:bg-muted/30 cursor-pointer" onClick={() => handleEdit(item)}>
                    <TableCell className="font-semibold text-primary">{item.name}</TableCell>
                    <TableCell>{item.brand}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{item.active}</TableCell>
                    <TableCell>{item.form}</TableCell>
                    <TableCell>
                      <Badge variant={item.status === 'Active' ? 'secondary' : 'outline'}>
                        {item.status === 'Active' ? 'Активен' : 'Черновик'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-xs">{item.updated}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
          <div className="p-4 border-t bg-muted/5 flex items-center justify-between">
             <p className="text-xs text-muted-foreground">Показано {filteredItems.length} из {items.length} записей</p>
             <div className="flex gap-1">
                <Button variant="outline" size="icon" className="h-8 w-8"><ChevronLeft className="h-4 w-4" /></Button>
                <Button variant="outline" size="icon" className="h-8 w-8 bg-primary text-primary-foreground">1</Button>
                <Button variant="outline" size="icon" className="h-8 w-8"><ChevronRight className="h-4 w-4" /></Button>
             </div>
          </div>
        </Card>
      </div>

      <Dialog open={!!editingItem} onOpenChange={(open) => !open && setEditingItem(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Карточка БАД</DialogTitle>
          </DialogHeader>
          {editingItem && (
            <div className="space-y-6 py-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Название продукта</Label>
                        <Input value={editingItem.name} onChange={(e) => setEditingItem({...editingItem, name: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                        <Label>Бренд</Label>
                        <Input value={editingItem.brand} onChange={(e) => setEditingItem({...editingItem, brand: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                        <Label>Форма выпуска</Label>
                        <Input value={editingItem.form} onChange={(e) => setEditingItem({...editingItem, form: e.target.value})} placeholder="Капсулы, жидкость..." />
                    </div>
                    <div className="space-y-2">
                        <Label>Артикул / SKU</Label>
                        <Input placeholder="Необязательно" />
                    </div>
                </div>

                <Tabs defaultValue="ingredients">
                    <TabsList>
                        <TabsTrigger value="ingredients">Ингредиенты</TabsTrigger>
                        <TabsTrigger value="functions">Функции и назначения</TabsTrigger>
                        <TabsTrigger value="info">Дополнительно</TabsTrigger>
                    </TabsList>
                    <TabsContent value="ingredients" className="space-y-4 mt-4">
                        <div className="border rounded-md p-4 bg-muted/10">
                            <h4 className="text-sm font-medium mb-3">Состав (на порцию)</h4>
                            {editingItem.ingredients.map((ing: any, idx: number) => (
                                <div key={idx} className="flex gap-2 mb-2 items-center">
                                    <Input value={ing.name} className="flex-1" onChange={(e) => {
                                        const newIngs = [...editingItem.ingredients];
                                        newIngs[idx].name = e.target.value;
                                        setEditingItem({...editingItem, ingredients: newIngs});
                                    }} />
                                    <Input value={ing.amount} className="w-24" placeholder="Доза" onChange={(e) => {
                                        const newIngs = [...editingItem.ingredients];
                                        newIngs[idx].amount = e.target.value;
                                        setEditingItem({...editingItem, ingredients: newIngs});
                                    }} />
                                    <Button variant="ghost" size="icon" onClick={() => {
                                        const newIngs = editingItem.ingredients.filter((_: any, i: number) => i !== idx);
                                        setEditingItem({...editingItem, ingredients: newIngs});
                                    }}>
                                        <Trash2 className="h-4 w-4 text-muted-foreground" />
                                    </Button>
                                </div>
                            ))}
                            <Button variant="outline" size="sm" onClick={() => setEditingItem({...editingItem, ingredients: [...editingItem.ingredients, {name: "", amount: ""}]})}>
                                <Plus className="h-3 w-3 mr-2" /> Добавить ингредиент
                            </Button>
                        </div>
                    </TabsContent>
                    <TabsContent value="functions" className="space-y-4 mt-4">
                        <div className="space-y-2">
                            <Label>Биохимические функции</Label>
                            <Input placeholder="Например: Метилирование, Поддержка митохондрий..." />
                        </div>
                        <div className="space-y-2">
                            <Label>Клинические состояния</Label>
                            <Input placeholder="Например: ИР, СРК, Дефицит магния..." />
                        </div>
                    </TabsContent>
                    <TabsContent value="info" className="space-y-4 mt-4">
                        <div className="space-y-2">
                            <Label>Описание</Label>
                            <Textarea placeholder="Описание продукта..." />
                        </div>
                        <div className="space-y-2">
                            <Label>Ссылка на продукт</Label>
                            <Input placeholder="https://..." />
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingItem(null)}>Отмена</Button>
            <Button onClick={handleSave}>Сохранить</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
