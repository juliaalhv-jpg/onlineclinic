import { 
  ArrowLeft, 
  Search, 
  Plus, 
  Trash2, 
  Save, 
  Send,
  GripVertical,
  Pill,
  Apple,
  Moon,
  ClipboardList,
  Clock,
  Copy,
  Table,
  Eye,
  BookTemplate,
  Loader2
} from "lucide-react";
import { Link, useLocation } from "wouter";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { ProtocolTemplate } from "@shared/schema";

// Mock Library Data
import { LIBRARY_ITEMS, MOCK_LIFESTYLE_RECOMMENDATIONS, SUPPLEMENTS_DB, DIET_PROTOCOLS } from "@/lib/mockData";

export default function ProtocolBuilder() {
  const [_, setLocation] = useLocation();
  const { toast } = useToast();
  const [draftItems, setDraftItems] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [templateName, setTemplateName] = useState("");
  const [templateCategory, setTemplateCategory] = useState("");

  const { data: templates = [], isLoading: templatesLoading } = useQuery<ProtocolTemplate[]>({
    queryKey: ["/api/protocol-templates"],
  });

  const saveTemplateMutation = useMutation({
    mutationFn: async (data: { name: string; category: string; items: any[] }) => {
      return apiRequest("POST", "/api/protocol-templates", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/protocol-templates"] });
      setShowSaveDialog(false);
      setTemplateName("");
      setTemplateCategory("");
      toast({ title: "Шаблон сохранён", description: "Шаблон протокола добавлен в библиотеку." });
    },
  });

  const deleteTemplateMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/protocol-templates/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/protocol-templates"] });
      toast({ title: "Шаблон удалён" });
    },
  });

  const loadTemplate = (template: ProtocolTemplate) => {
    const items = (template.items || []).map((item: any) => ({
      ...item,
      uniqueId: Math.random().toString(),
      intakeTime: item.intakeTime || [],
      intakeRelation: item.intakeRelation || "",
    }));
    setDraftItems(items);
    toast({ title: "Шаблон применён", description: `Загружен: ${template.name}` });
  };

  const addToDraft = (item: any) => {
    setDraftItems([...draftItems, { 
      ...item, 
      uniqueId: Math.random().toString(), 
      dosage: item.defaultDosage || item.dosage || "", 
      frequency: "", 
      duration: "",
      intakeTime: [], // Morning, Lunch, Evening, Bedtime
      intakeRelation: "", // Before, After, With food
    }]);
  };

  const removeFromDraft = (uniqueId: string) => {
    setDraftItems(draftItems.filter(i => i.uniqueId !== uniqueId));
  };

  const updateItem = (uniqueId: string, field: string, value: any) => {
    setDraftItems(draftItems.map(i => i.uniqueId === uniqueId ? { ...i, [field]: value } : i));
  };

  const handlePublish = () => {
    toast({
      title: "Протокол опубликован",
      description: "Клиент получил уведомление и доступ к протоколу.",
    });
    setTimeout(() => setLocation("/dashboard"), 1500);
  };

  const filteredSupplements = SUPPLEMENTS_DB.filter(i => 
    i.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    i.active.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredLifestyle = MOCK_LIFESTYLE_RECOMMENDATIONS.filter(i =>
    i.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.category.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  // Flatten diet protocols for the search list
  const allDietItems = DIET_PROTOCOLS.flatMap(category => 
    category.items.map(item => ({...item, category: category.category}))
  );
  
  const filteredDiets = allDietItems.filter(i => 
    i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderSchemePreview = () => (
    <Card className="border shadow-none">
      <CardHeader className="bg-muted/5 pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <Table className="h-4 w-4 text-primary" /> Схема приема БАД (Предпросмотр)
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/30 text-muted-foreground border-b">
              <tr>
                <th className="px-4 py-2 font-medium w-32">Время</th>
                <th className="px-4 py-2 font-medium w-40">Прием</th>
                <th className="px-4 py-2 font-medium">БАД</th>
                <th className="px-4 py-2 font-medium w-24">Доза</th>
                <th className="px-4 py-2 font-medium w-32">Длительность</th>
                <th className="px-4 py-2 font-medium w-48">Комментарий</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {['Утро', 'Обед', 'Вечер', 'Перед сном'].map((timeSlot) => {
                const itemsInSlot = draftItems.filter(i => 
                  i.type === 'supplement' && 
                  i.intakeTime?.includes(timeSlot)
                );
                
                if (itemsInSlot.length === 0) return null;

                return itemsInSlot.map((item, idx) => (
                  <tr key={item.uniqueId + timeSlot} className="hover:bg-muted/5">
                    {idx === 0 && (
                      <td className="px-4 py-2 font-medium border-r bg-muted/5 align-top pt-3" rowSpan={itemsInSlot.length}>
                        {timeSlot}
                      </td>
                    )}
                    <td className="px-4 py-2 text-muted-foreground">{item.intakeRelation}</td>
                    <td className="px-4 py-2 font-medium text-primary">{item.name}</td>
                    <td className="px-4 py-2">{item.dosage}</td>
                    <td className="px-4 py-2">{item.duration}</td>
                    <td className="px-4 py-2 text-xs text-muted-foreground italic">{item.notes}</td>
                  </tr>
                ));
              })}
              {draftItems.filter(i => i.type === 'supplement' && (!i.intakeTime || i.intakeTime.length === 0)).length > 0 && (
                 <tr>
                    <td className="px-4 py-2 font-medium border-r bg-muted/5 align-top pt-3" colSpan={1}>
                       Не указано
                    </td>
                    <td colSpan={5} className="p-0">
                       <table className="w-full">
                          <tbody>
                            {draftItems.filter(i => i.type === 'supplement' && (!i.intakeTime || i.intakeTime.length === 0)).map(item => (
                              <tr key={item.uniqueId}>
                                 <td className="px-4 py-2 w-40 text-muted-foreground">-</td>
                                 <td className="px-4 py-2 font-medium text-primary">{item.name}</td>
                                 <td className="px-4 py-2 w-24">{item.dosage}</td>
                                 <td className="px-4 py-2 w-32">{item.duration}</td>
                                 <td className="px-4 py-2 w-48 text-xs text-muted-foreground italic">{item.notes}</td>
                              </tr>
                            ))}
                          </tbody>
                       </table>
                    </td>
                 </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <MainLayout>
      <div className="space-y-6 h-[calc(100vh-8rem)] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Конструктор протокола</h1>
              <p className="text-sm text-muted-foreground">Создание программы оздоровления</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant={showPreview ? "secondary" : "outline"} onClick={() => setShowPreview(!showPreview)}>
              <Eye className="mr-2 h-4 w-4" />
              {showPreview ? "Редактор" : "Предпросмотр схемы"}
            </Button>
            <Button
              variant="outline"
              disabled={draftItems.length === 0}
              onClick={() => setShowSaveDialog(true)}
            >
              <Save className="mr-2 h-4 w-4" />
              Сохранить шаблон
            </Button>
            <Button onClick={handlePublish}>
              <Send className="mr-2 h-4 w-4" />
              Опубликовать
            </Button>
          </div>
        </div>

        {/* Main Workspace */}
        {showPreview ? (
          <div className="flex-1 min-h-0 overflow-y-auto px-1">
             <div className="max-w-4xl mx-auto space-y-6 pb-12">
               {renderSchemePreview()}
               
               <Card>
                 <CardHeader>
                   <CardTitle className="text-base">Другие назначения</CardTitle>
                 </CardHeader>
                 <CardContent>
                   <ul className="space-y-2">
                     {draftItems.filter(i => i.type !== 'supplement').map(item => (
                       <li key={item.uniqueId} className="flex gap-2 items-start p-2 border rounded bg-slate-50">
                          {item.type === 'diet' && <Apple className="h-4 w-4 mt-0.5 text-green-600" />}
                          {item.type === 'lifestyle' && <Moon className="h-4 w-4 mt-0.5 text-indigo-600" />}
                          <div>
                            <div className="font-medium">{item.name}</div>
                            <div className="text-sm text-muted-foreground">{item.notes}</div>
                          </div>
                       </li>
                     ))}
                     {draftItems.filter(i => i.type !== 'supplement').length === 0 && (
                        <li className="text-muted-foreground text-sm italic">Нет дополнительных назначений</li>
                     )}
                   </ul>
                 </CardContent>
               </Card>
             </div>
          </div>
        ) : (
        <div className="grid grid-cols-12 gap-6 flex-1 min-h-0">
          
          {/* LEFT: Library */}
          <Card className="col-span-5 flex flex-col h-full border-r shadow-none rounded-none md:rounded-lg overflow-hidden">
            <Tabs defaultValue="supplements" className="flex flex-col h-full">
              <TabsList className="w-full grid grid-cols-4 rounded-none border-b h-14">
                <TabsTrigger value="supplements">БАД</TabsTrigger>
                <TabsTrigger value="lifestyle" className="whitespace-normal leading-tight text-xs">Образ<br/>жизни</TabsTrigger>
                <TabsTrigger value="diet" className="text-xs">Рацион</TabsTrigger>
                <TabsTrigger value="templates" className="text-xs">Шаблоны</TabsTrigger>
              </TabsList>

              <TabsContent value="supplements" className="flex-1 flex flex-col min-h-0 overflow-hidden m-0">
                <div className="p-4 border-b">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="Поиск БАД..." 
                      className="pl-9 bg-muted/30" 
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-2">
                  {filteredSupplements.map((item) => (
                    <div 
                      key={item.id} 
                      className="flex items-center justify-between p-3 rounded-md border bg-card hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors group"
                      onClick={() => addToDraft({...item, type: 'supplement'})}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`h-8 w-8 rounded flex items-center justify-center bg-muted text-muted-foreground group-hover:bg-background`}>
                          <Pill className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{item.name}</p>
                          <p className="text-[10px] text-muted-foreground">{item.brand} • {item.dosage}</p>
                        </div>
                      </div>
                      <Plus className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="lifestyle" className="flex-1 flex flex-col min-h-0 overflow-hidden m-0">
                <div className="p-4 border-b">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="Поиск рекомендаций..." 
                      className="pl-9 bg-muted/30" 
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-2">
                  {filteredLifestyle.map((item) => (
                    <div 
                      key={item.id} 
                      className="flex items-center justify-between p-3 rounded-md border bg-card hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors group"
                      onClick={() => addToDraft({ 
                        id: item.id, 
                        type: 'lifestyle', 
                        name: item.title, 
                        defaultDosage: '', 
                        category: item.category, 
                        notes: item.description 
                      })}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`h-8 w-8 rounded flex items-center justify-center bg-pink-50 text-pink-600 group-hover:bg-background`}>
                          <Moon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{item.title}</p>
                          <p className="text-[10px] text-muted-foreground">{item.category}</p>
                        </div>
                      </div>
                      <Plus className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="diet" className="flex-1 flex flex-col min-h-0 overflow-hidden m-0">
                <div className="p-4 border-b">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="Поиск рационов..." 
                      className="pl-9 bg-muted/30" 
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-2">
                  {filteredDiets.map((item) => (
                    <div 
                      key={item.id} 
                      className="flex items-center justify-between p-3 rounded-md border bg-card hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors group"
                      onClick={() => addToDraft({ 
                        id: item.id, 
                        type: 'diet', 
                        name: item.name, 
                        defaultDosage: '', 
                        category: item.category, 
                        notes: item.description 
                      })}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`h-8 w-8 rounded flex items-center justify-center bg-green-50 text-green-600 group-hover:bg-background`}>
                          <Apple className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{item.name}</p>
                          <p className="text-[10px] text-muted-foreground">{item.category}</p>
                        </div>
                      </div>
                      <Plus className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="templates" className="flex-1 overflow-y-auto p-4 space-y-4 m-0">
                {templatesLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                  </div>
                ) : templates.length === 0 ? (
                  <div className="text-center py-10 text-muted-foreground">
                    <ClipboardList className="h-10 w-10 mx-auto mb-3 opacity-20" />
                    <p className="text-sm font-medium">Нет сохранённых шаблонов</p>
                    <p className="text-xs opacity-70 mt-1">Составьте протокол и нажмите «Сохранить шаблон»</p>
                  </div>
                ) : (
                  templates.map((tpl) => (
                    <Card key={tpl.id} className="hover:border-primary transition-colors group">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          {tpl.category ? <Badge variant="secondary">{tpl.category}</Badge> : <span />}
                          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6 text-primary"
                              onClick={() => loadTemplate(tpl)}
                              title="Загрузить шаблон"
                            >
                              <Copy className="h-3.5 w-3.5" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6 text-destructive"
                              onClick={() => deleteTemplateMutation.mutate(tpl.id)}
                              title="Удалить шаблон"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        </div>
                        <h4 className="font-bold">{tpl.name}</h4>
                        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1"><Pill className="h-3 w-3" /> {(tpl.items || []).length} поз.</span>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-3 w-full text-xs h-7"
                          onClick={() => loadTemplate(tpl)}
                        >
                          Применить шаблон
                        </Button>
                      </CardContent>
                    </Card>
                  ))
                )}
              </TabsContent>
            </Tabs>
          </Card>

          {/* RIGHT: Builder Canvas */}
          <Card className="col-span-7 flex flex-col h-full bg-muted/10 shadow-inner overflow-hidden">
            <CardHeader className="pb-4 border-b bg-background rounded-t-lg">
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="protocol-name">Название протокола</Label>
                    <Input id="protocol-name" placeholder="Например: Базовая поддержка ЖКТ" className="font-medium" />
                  </div>
                  <div className="space-y-2">
                    <Label>Клиент</Label>
                    <Select defaultValue="pat-1">
                      <SelectTrigger>
                        <SelectValue placeholder="Выберите клиента" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pat-1">Алексей Иванов</SelectItem>
                        <SelectItem value="pat-2">Мария Петрова</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="flex-1 overflow-y-auto p-6 space-y-4">
              {draftItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed rounded-lg p-12">
                  <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mb-4 text-muted-foreground/50">
                    <ClipboardList className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-medium">Протокол пуст</h3>
                  <p className="text-sm text-center max-w-xs mt-2">
                    Выберите назначения из библиотеки или примените шаблон, чтобы сформировать программу.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {draftItems.map((item, index) => (
                    <div key={item.uniqueId} className="group relative flex gap-4 p-4 rounded-lg border bg-background shadow-sm hover:shadow-md transition-all animate-in slide-in-from-left-2 duration-300">
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 rounded-l-lg bg-primary/20 group-hover:bg-primary transition-colors" />
                      
                      <div className="mt-2 text-muted-foreground cursor-grab active:cursor-grabbing">
                        <GripVertical className="h-4 w-4" />
                      </div>

                      <div className="flex-1 space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="uppercase text-[10px] tracking-wider">{item.type}</Badge>
                            <h4 className="font-semibold text-base">{item.name}</h4>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                            onClick={() => removeFromDraft(item.uniqueId)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>

                        {item.type === 'supplement' ? (
                          <>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                               <div className="space-y-1.5">
                                 <Label className="text-xs text-muted-foreground">Время приема (выберите все подходящие)</Label>
                                 <ToggleGroup 
                                   type="multiple" 
                                   variant="outline" 
                                   className="justify-start" 
                                   value={item.intakeTime || []}
                                   onValueChange={(val) => updateItem(item.uniqueId, 'intakeTime', val)}
                                 >
                                   <ToggleGroupItem value="Утро" className="h-8 text-xs px-2" aria-label="Утро">Утро</ToggleGroupItem>
                                   <ToggleGroupItem value="Обед" className="h-8 text-xs px-2" aria-label="Обед">Обед</ToggleGroupItem>
                                   <ToggleGroupItem value="Вечер" className="h-8 text-xs px-2" aria-label="Вечер">Вечер</ToggleGroupItem>
                                   <ToggleGroupItem value="Перед сном" className="h-8 text-xs px-2" aria-label="Перед сном">Сон</ToggleGroupItem>
                                 </ToggleGroup>
                               </div>

                               <div className="space-y-1.5">
                                 <Label className="text-xs text-muted-foreground">Связь с едой</Label>
                                 <Select 
                                   value={item.intakeRelation}
                                   onValueChange={(v) => updateItem(item.uniqueId, 'intakeRelation', v)}
                                 >
                                   <SelectTrigger className="h-8 text-sm">
                                     <SelectValue placeholder="Не важно" />
                                   </SelectTrigger>
                                   <SelectContent>
                                     <SelectItem value="До еды (за 15-30 мин)">До еды</SelectItem>
                                     <SelectItem value="Во время еды">Во время еды</SelectItem>
                                     <SelectItem value="Сразу после еды">После еды</SelectItem>
                                     <SelectItem value="Натощак">Натощак</SelectItem>
                                     <SelectItem value="Не зависит от еды">Не зависит от еды</SelectItem>
                                   </SelectContent>
                                 </Select>
                               </div>
                             </div>

                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                               <div className="space-y-1.5">
                                 <Label className="text-xs text-muted-foreground">Дозировка (на один прием)</Label>
                                 <Input 
                                   value={item.dosage} 
                                   onChange={(e) => updateItem(item.uniqueId, 'dosage', e.target.value)}
                                   className="h-8 text-sm" 
                                   placeholder="500 мг"
                                 />
                               </div>
                               <div className="space-y-1.5">
                                 <Label className="text-xs text-muted-foreground">Длительность курса</Label>
                                 <Input 
                                   value={item.duration} 
                                   onChange={(e) => updateItem(item.uniqueId, 'duration', e.target.value)}
                                   className="h-8 text-sm" 
                                   placeholder="1 месяц"
                                 />
                               </div>
                             </div>
                          </>
                        ) : (
                          // Standard View for non-supplements
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <div className="space-y-1.5">
                               <Label className="text-xs text-muted-foreground">Длительность</Label>
                               <Input 
                                   value={item.duration} 
                                   onChange={(e) => updateItem(item.uniqueId, 'duration', e.target.value)}
                                   className="h-8 text-sm" 
                                   placeholder="2 недели"
                                 />
                             </div>
                          </div>
                        )}

                        <div className="space-y-1.5">
                          <Label className="text-xs text-muted-foreground">Комментарий для клиента</Label>
                          <Input 
                            className="h-8 text-sm bg-muted/20" 
                            placeholder={item.type === 'supplement' ? "Например: запивать большим количеством воды..." : "Комментарий..."}
                            value={item.notes || ""}
                            onChange={(e) => updateItem(item.uniqueId, 'notes', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
        )}
      </div>

      <Dialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Сохранить как шаблон</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Название шаблона</Label>
              <Input
                placeholder="Например: Базовый детокс"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Категория (необязательно)</Label>
              <Input
                placeholder="Например: ЖКТ, Детоксикация..."
                value={templateCategory}
                onChange={(e) => setTemplateCategory(e.target.value)}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Будет сохранено {draftItems.length} позиций. Шаблон появится во вкладке «Шаблоны» и его можно будет применить к любому клиенту.
            </p>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Отмена</Button>
            </DialogClose>
            <Button
              disabled={!templateName.trim() || saveTemplateMutation.isPending}
              onClick={() => saveTemplateMutation.mutate({
                name: templateName.trim(),
                category: templateCategory.trim(),
                items: draftItems.map(({ uniqueId, ...item }) => item),
              })}
            >
              {saveTemplateMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Сохранить
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
