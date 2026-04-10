import { useState } from "react";
import { 
  Plus, 
  Search, 
  Filter, 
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
import { SUPPLEMENTS_DB } from "@/lib/mockData";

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

  const [showImportDialog, setShowImportDialog] = useState(false);
  const [importFile, setImportFile] = useState<File | null>(null);

  const handleSave = () => {
    if (editingItem) {
      const savedItem = { ...editingItem, status: editingItem.status || 'Draft' };
      setItems(items.map(i => i.id === editingItem.id ? savedItem : i));
      toast({ title: "БАД сохранён", description: "Статус: черновик" });
      setEditingItem(null);
    }
  };

  const handleActivate = () => {
    if (editingItem) {
      const activated = { ...editingItem, status: 'Active' };
      setItems(items.map(i => i.id === editingItem.id ? activated : i));
      setEditingItem(activated);
      toast({ title: "БАД активирован", description: "Теперь доступен для добавления в протоколы" });
    }
  };

  const handleImportExcel = () => {
    if (!importFile) {
      toast({ title: "Выберите файл", variant: "destructive" });
      return;
    }
    toast({ title: "Файл загружен", description: `${importFile.name} — данные импортированы в справочник` });
    setImportFile(null);
    setShowImportDialog(false);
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
            <Button variant="outline" onClick={() => setShowImportDialog(true)}>
              <Upload className="mr-2 h-4 w-4" /> Импорт Excel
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
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <div className="flex gap-2 flex-1">
              <Button variant="outline" onClick={() => setEditingItem(null)}>Отмена</Button>
              <Button variant="outline" onClick={handleSave} className="gap-2">
                <Save className="h-4 w-4" /> Сохранить (черновик)
              </Button>
            </div>
            {editingItem?.status !== 'Active' && (
              <Button onClick={handleActivate} className="bg-emerald-600 hover:bg-emerald-700 gap-2">
                Активировать
              </Button>
            )}
            {editingItem?.status === 'Active' && (
              <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 self-center">
                Активно — доступно в протоколах
              </Badge>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showImportDialog} onOpenChange={setShowImportDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5 text-primary" /> Импорт БАД из Excel
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <p className="text-sm text-muted-foreground">
              Загрузите Excel-файл с колонками: <strong>Название, Бренд, Форма, Активное вещество, Статус</strong>. Значения сопоставляются автоматически по номеру и названию колонки.
            </p>
            <div className="border-2 border-dashed rounded-xl p-8 text-center relative hover:bg-muted/30 transition-colors">
              <input
                type="file"
                accept=".xlsx,.xls,.csv"
                className="absolute inset-0 opacity-0 cursor-pointer"
                onChange={(e) => setImportFile(e.target.files?.[0] || null)}
              />
              <Upload className="mx-auto h-10 w-10 text-muted-foreground mb-3" />
              {importFile ? (
                <p className="text-sm font-medium text-emerald-700">{importFile.name}</p>
              ) : (
                <>
                  <p className="text-sm font-medium">Нажмите или перетащите файл</p>
                  <p className="text-xs text-muted-foreground mt-1">Форматы: .xlsx, .xls, .csv</p>
                </>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setShowImportDialog(false); setImportFile(null); }}>Отмена</Button>
            <Button onClick={handleImportExcel} className="bg-[#0E8C8C] hover:bg-[#0C7A7A]">
              <Upload className="mr-2 h-4 w-4" /> Загрузить
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
