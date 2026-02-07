import { useState } from "react";
import { Link } from "wouter";
import { 
  ArrowLeft, 
  Search, 
  Utensils, 
  Edit2, 
  Plus, 
  Merge, 
  Save, 
  Trash2,
  FileText,
  List,
  Ban,
  CheckCircle2,
  ChefHat,
  CalendarDays,
  Info
} from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { DIET_PROTOCOLS } from "@/lib/mockData";

export default function DietProtocols() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProtocols, setSelectedProtocols] = useState<string[]>([]);
  const [isMergeMode, setIsMergeMode] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [protocols, setProtocols] = useState(DIET_PROTOCOLS);

  const filteredCategories = protocols.map(cat => ({
    ...cat,
    items: cat.items.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(cat => cat.items.length > 0);

  const handleToggleSelect = (id: string) => {
    if (selectedProtocols.includes(id)) {
      setSelectedProtocols(selectedProtocols.filter(p => p !== id));
    } else {
      setSelectedProtocols([...selectedProtocols, id]);
    }
  };

  const handleMerge = () => {
    if (selectedProtocols.length < 2) {
      toast({ title: "Ошибка", description: "Выберите минимум 2 протокола для объединения", variant: "destructive" });
      return;
    }
    
    // In a real app, this would open a complex merge UI
    toast({ 
      title: "Протоколы объединены", 
      description: `Создан новый комбинированный протокол из ${selectedProtocols.length} выбранных.` 
    });
    setSelectedProtocols([]);
    setIsMergeMode(false);
  };

  const handleEdit = (item: any) => {
    setEditingItem({ 
      ...item,
      indications: item.indications || "",
      allowedProducts: item.allowedProducts || "",
      excludedProducts: item.excludedProducts || "",
      menu7Days: item.menu7Days || "",
      recipes: item.recipes || ""
    });
  };

  const handleSave = () => {
    // Mock save logic
    toast({ title: "Изменения сохранены" });
    setEditingItem(null);
  };

  return (
    <MainLayout>
      <div className="space-y-6 h-[calc(100vh-8rem)] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <Link href="/references">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Рационы питания</h1>
              <p className="text-sm text-muted-foreground">Справочник диетических протоколов и паттернов</p>
            </div>
          </div>
          <div className="flex gap-2">
             {isMergeMode ? (
               <>
                 <Button variant="outline" onClick={() => { setIsMergeMode(false); setSelectedProtocols([]); }}>Отмена</Button>
                 <Button onClick={handleMerge} disabled={selectedProtocols.length < 2}>
                   <Merge className="mr-2 h-4 w-4" />
                   Объединить ({selectedProtocols.length})
                 </Button>
               </>
             ) : (
               <>
                 <Button variant="outline" onClick={() => setIsMergeMode(true)}>
                   <Merge className="mr-2 h-4 w-4" />
                   Объединить
                 </Button>
                 <Button>
                   <Plus className="mr-2 h-4 w-4" />
                   Добавить рацион
                 </Button>
               </>
             )}
          </div>
        </div>

        {/* Search */}
        <div className="relative shrink-0">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Поиск рационов..." 
            className="pl-9 bg-white" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Content */}
        <ScrollArea className="flex-1 -mx-6 px-6">
          <div className="space-y-8 pb-12">
            {filteredCategories.map((category) => (
              <div key={category.id} className="space-y-4">
                <h3 className="font-semibold text-lg flex items-center gap-2 text-primary/80">
                  <Utensils className="h-5 w-5" />
                  {category.category}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.items.map((item) => (
                    <Card 
                      key={item.id} 
                      className={`
                        transition-all cursor-pointer hover:shadow-md 
                        ${selectedProtocols.includes(item.id) ? 'ring-2 ring-primary border-primary bg-primary/5' : ''}
                        ${isMergeMode ? 'hover:border-primary' : ''}
                      `}
                      onClick={() => isMergeMode ? handleToggleSelect(item.id) : handleEdit(item)}
                    >
                      <CardHeader className="p-4 pb-2">
                        <div className="flex justify-between items-start gap-2">
                          <CardTitle className="text-base leading-tight">{item.name}</CardTitle>
                          {isMergeMode && (
                            <div className={`h-4 w-4 rounded-full border border-primary ${selectedProtocols.includes(item.id) ? 'bg-primary' : ''}`} />
                          )}
                        </div>
                      </CardHeader>
                      <CardContent className="p-4 pt-2 space-y-3">
                        <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                        <div className="flex gap-2">
                          {(item as any).menu7Days && <Badge variant="secondary" className="text-[10px] h-5 px-1.5"><CalendarDays className="h-3 w-3 mr-1" /> Меню</Badge>}
                          {(item as any).recipes && <Badge variant="secondary" className="text-[10px] h-5 px-1.5"><ChefHat className="h-3 w-3 mr-1" /> Рецепты</Badge>}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Detail/Edit Dialog */}
      <Dialog open={!!editingItem} onOpenChange={(open) => !open && setEditingItem(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Редактирование рациона</DialogTitle>
          </DialogHeader>
          {editingItem && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="col-span-1 space-y-4">
                  <div className="space-y-2">
                    <Label>Название</Label>
                    <Input value={editingItem.name} onChange={(e) => setEditingItem({...editingItem, name: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Краткое описание</Label>
                    <Textarea 
                      value={editingItem.description} 
                      onChange={(e) => setEditingItem({...editingItem, description: e.target.value})} 
                      className="h-32"
                    />
                  </div>
                </div>

                <div className="col-span-1 md:col-span-2">
                  <Tabs defaultValue="info">
                    <TabsList className="w-full justify-start overflow-x-auto">
                      <TabsTrigger value="info"><Info className="h-4 w-4 mr-2" /> Описание и показания</TabsTrigger>
                      <TabsTrigger value="products"><List className="h-4 w-4 mr-2" /> Продукты</TabsTrigger>
                      <TabsTrigger value="menu"><CalendarDays className="h-4 w-4 mr-2" /> Меню</TabsTrigger>
                      <TabsTrigger value="recipes"><ChefHat className="h-4 w-4 mr-2" /> Рецепты</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="info" className="space-y-4 mt-4">
                      <div className="space-y-2">
                        <Label>Показания к применению</Label>
                        <Textarea 
                          value={editingItem.indications} 
                          onChange={(e) => setEditingItem({...editingItem, indications: e.target.value})} 
                          className="min-h-[200px]"
                          placeholder="Опишите состояния, при которых рекомендуется этот рацион..."
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="products" className="space-y-4 mt-4">
                      <div className="space-y-2">
                        <Label className="text-emerald-600 flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Разрешенные продукты</Label>
                        <Textarea 
                          value={editingItem.allowedProducts} 
                          onChange={(e) => setEditingItem({...editingItem, allowedProducts: e.target.value})} 
                          className="min-h-[150px] bg-emerald-50/30 border-emerald-100 focus-visible:ring-emerald-500"
                          placeholder="Список разрешенных продуктов..."
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-rose-600 flex items-center gap-2"><Ban className="h-4 w-4" /> Запрещенные продукты</Label>
                        <Textarea 
                          value={editingItem.excludedProducts} 
                          onChange={(e) => setEditingItem({...editingItem, excludedProducts: e.target.value})} 
                          className="min-h-[150px] bg-rose-50/30 border-rose-100 focus-visible:ring-rose-500"
                          placeholder="Список исключенных продуктов..."
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="menu" className="space-y-4 mt-4">
                      <div className="space-y-2">
                        <Label>Примерное меню на 7 дней</Label>
                        <Textarea 
                          value={editingItem.menu7Days} 
                          onChange={(e) => setEditingItem({...editingItem, menu7Days: e.target.value})} 
                          className="min-h-[300px] font-mono text-sm"
                          placeholder="Понедельник: ...&#10;Вторник: ..."
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="recipes" className="space-y-4 mt-4">
                      <div className="space-y-2">
                        <Label>Рецепты блюд</Label>
                        <Textarea 
                          value={editingItem.recipes} 
                          onChange={(e) => setEditingItem({...editingItem, recipes: e.target.value})} 
                          className="min-h-[300px]"
                          placeholder="Описание рецептов и способов приготовления..."
                        />
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              </div>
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
