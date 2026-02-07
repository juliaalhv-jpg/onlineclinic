import { useParams } from "wouter";
import { 
  ArrowLeft, 
  Calendar as CalendarIcon, 
  Mail, 
  Phone, 
  FileText, 
  Pill, 
  Activity, 
  MessageSquare,
  ClipboardCheck,
  Plus,
  ClipboardList,
  BookOpen,
  FileSearch,
  CheckCircle2,
  Trash2,
  Eye,
  EyeOff,
  Utensils
} from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { MOCK_CLIENTS, MOCK_PROTOCOLS } from "@/lib/mockData";
import { Link, useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function ClientDetails() {
  const { id } = useParams();
  const [_, setLocation] = useLocation();
  const { toast } = useToast();
  const client = MOCK_CLIENTS.find(p => p.id === id) || MOCK_CLIENTS[0];
  const activeProtocol = MOCK_PROTOCOLS.find(p => p.clientId === client.id);

  const [notes, setNotes] = useState([
    { id: 1, type: 'public', text: "Не забудьте принимать магний за 30 минут до сна.", date: "Сегодня, 10:00", author: "Александр Иванов" },
    { id: 2, type: 'internal', text: "Подозрение на гипотиреоз. Нужно назначить расширенную панель щитовидной железы.", date: "Вчера, 14:30", author: "Александр Иванов" }
  ]);
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [newNoteText, setNewNoteText] = useState("");
  const [newNoteType, setNewNoteType] = useState('public');

  const handleAction = (label: string, route?: string) => {
    if (route) {
      setLocation(route);
    } else {
      toast({
        title: "Действие: " + label,
        description: "Функционал в разработке для данного прототипа.",
      });
    }
  };

  const handleAddNote = () => {
    if (!newNoteText.trim()) return;
    const note = {
      id: Math.random(),
      type: newNoteType,
      text: newNoteText,
      date: "Только что",
      author: "Александр Иванов"
    };
    setNotes([note, ...notes]);
    setNewNoteText("");
    setIsAddingNote(false);
    toast({ title: "Заметка добавлена" });
  };

  return (
    <MainLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        
        {/* Header / Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Link href="/patients">
            <a className="hover:text-primary flex items-center gap-1">
              <ArrowLeft className="h-4 w-4" />
              Все клиенты
            </a>
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium">{client.fullName}</span>
        </div>

        {/* Profile Card */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          <Card className="w-full lg:w-80 shrink-0">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <Avatar className="h-24 w-24 mb-4 border-4 border-muted/20">
                  <AvatarImage src={client.avatar} />
                  <AvatarFallback className="text-2xl">{client.fullName[0]}</AvatarFallback>
                </Avatar>
                <h2 className="text-xl font-bold">{client.fullName}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline">{client.age} лет</Badge>
                  <Badge variant="secondary" className="capitalize">{client.gender === 'male' ? 'Мужской' : 'Женский'}</Badge>
                </div>
                
                <div className="mt-6 w-full space-y-3 text-left">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span className="truncate">{client.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>+7 (999) 000-00-00</span>
                  </div>
                </div>

                <div className="mt-8 w-full space-y-2">
                  <p className="text-xs font-semibold text-muted-foreground uppercase text-left mb-3">Быстрые действия</p>
                  <Button variant="outline" className="w-full justify-start h-10 hover:bg-primary/5" onClick={() => handleAction("Добавить анализ")}>
                    <FileSearch className="mr-2 h-4 w-4 text-blue-500" /> Добавить анализ
                  </Button>
                  <Button variant="outline" className="w-full justify-start h-10 hover:bg-primary/5" onClick={() => handleAction("Протокол", "/protocols")}>
                    <ClipboardList className="mr-2 h-4 w-4 text-emerald-500" /> Протокол
                  </Button>
                  <Button variant="outline" className="w-full justify-start h-10 hover:bg-primary/5" onClick={() => handleAction("Консультация")}>
                    <CalendarIcon className="mr-2 h-4 w-4 text-orange-500" /> Консультация
                  </Button>
                  <Button variant="outline" className="w-full justify-start h-10 hover:bg-primary/5" onClick={() => handleAction("Анкета")}>
                    <CheckCircle2 className="mr-2 h-4 w-4 text-purple-500" /> Анкета
                  </Button>
                  <Button variant="outline" className="w-full justify-start h-10 hover:bg-primary/5" onClick={() => handleAction("Дневник питания", `/diary-review?search=${encodeURIComponent(client.fullName)}`)}>
                    <Utensils className="mr-2 h-4 w-4 text-pink-500" /> Дневник питания
                  </Button>
                  <Button variant="outline" className="w-full justify-start h-10 hover:bg-primary/5" onClick={() => handleAction("Урок")}>
                    <BookOpen className="mr-2 h-4 w-4 text-cyan-500" /> Урок
                  </Button>
                </div>

                <div className="mt-6 w-full pt-6 border-t">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Комплаенс</span>
                    <span className={`text-sm font-bold ${client.compliance > 80 ? "text-emerald-600" : "text-amber-600"}`}>{client.compliance}%</span>
                  </div>
                  <Progress value={client.compliance} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex-1 w-full min-w-0">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="w-full justify-start h-12 bg-background border-b rounded-none p-0 gap-6 overflow-x-auto scrollbar-hide">
                {["overview", "profile", "notes", "anketa", "labs", "protocols", "timeline", "chat"].map((tab) => (
                  <TabsTrigger 
                    key={tab}
                    value={tab} 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary px-0 py-3 uppercase text-[10px] font-bold tracking-wider"
                  >
                    {tab === 'overview' ? 'Синопсис' : tab === 'profile' ? 'Профиль' : tab === 'notes' ? 'Примечания' : tab === 'anketa' ? 'Анкета' : tab === 'labs' ? 'Анализы' : tab === 'protocols' ? 'Протоколы' : tab === 'timeline' ? 'Таймлайн' : 'Чат'}
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="anketa" className="mt-6 space-y-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Анкета клиента</CardTitle>
                    <CardDescription>Заполнена 6 Февраля 2024</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Mock Filled Questionnaire Sections */}
                    <div className="space-y-4 border rounded-lg p-4">
                      <div className="flex justify-between items-center">
                        <h3 className="font-semibold text-lg">Персональные данные</h3>
                        <Badge variant="outline" className="text-emerald-600 bg-emerald-50">Заполнено</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                         <div>
                           <span className="text-muted-foreground block mb-1">Профессия</span>
                           <span className="font-medium">Менеджер проектов</span>
                         </div>
                         <div>
                           <span className="text-muted-foreground block mb-1">Ночные смены</span>
                           <span className="font-medium">Нет</span>
                         </div>
                      </div>
                      <div className="pt-2 border-t mt-2">
                        <label className="text-xs font-semibold uppercase text-muted-foreground mb-1.5 block">Комментарий специалиста</label>
                        <Textarea placeholder="Ваши заметки по разделу..." className="h-20 bg-amber-50/30 border-amber-100 resize-none" />
                      </div>
                    </div>

                    <div className="space-y-4 border rounded-lg p-4">
                      <div className="flex justify-between items-center">
                        <h3 className="font-semibold text-lg">Жалобы и симптомы</h3>
                        <Badge variant="outline" className="text-emerald-600 bg-emerald-50">Заполнено</Badge>
                      </div>
                      <div className="grid grid-cols-1 gap-4 text-sm">
                         <div>
                           <span className="text-muted-foreground block mb-1">Основная жалоба</span>
                           <span className="font-medium">Постоянная усталость во второй половине дня, сложно просыпаться по утрам. Тяга к сладкому.</span>
                         </div>
                         <div>
                           <span className="text-muted-foreground block mb-1">Отмеченные симптомы</span>
                           <div className="flex gap-2 flex-wrap">
                             <Badge variant="secondary">Усталость</Badge>
                             <Badge variant="secondary">Лишний вес</Badge>
                             <Badge variant="secondary">Тяга к сладкому</Badge>
                           </div>
                         </div>
                      </div>
                      <div className="pt-2 border-t mt-2">
                        <label className="text-xs font-semibold uppercase text-muted-foreground mb-1.5 block">Комментарий специалиста</label>
                        <Textarea placeholder="Ваши заметки по разделу..." className="h-20 bg-amber-50/30 border-amber-100 resize-none" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Functional Matrix Section */}
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-primary" />
                    <h2 className="text-xl font-bold">Функциональная Матрица</h2>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="border-t-4 border-t-blue-500">
                      <CardHeader className="pb-2">
                         <CardTitle className="text-base">Предшественники (Antecedents)</CardTitle>
                         <CardDescription className="text-xs">Генетика, семейная история</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Textarea className="bg-slate-50 min-h-[100px]" placeholder="Введите данные..." />
                      </CardContent>
                    </Card>

                    <Card className="border-t-4 border-t-red-500">
                      <CardHeader className="pb-2">
                         <CardTitle className="text-base">Триггеры (Triggers)</CardTitle>
                         <CardDescription className="text-xs">Запускающие события</CardDescription>
                      </CardHeader>
                      <CardContent>
                         <Textarea className="bg-slate-50 min-h-[100px]" placeholder="Введите данные..." />
                      </CardContent>
                    </Card>

                    <Card className="border-t-4 border-t-purple-500">
                      <CardHeader className="pb-2">
                         <CardTitle className="text-base">Медиаторы (Mediators)</CardTitle>
                         <CardDescription className="text-xs">Поддерживающие факторы</CardDescription>
                      </CardHeader>
                      <CardContent>
                         <Textarea className="bg-slate-50 min-h-[100px]" placeholder="Введите данные..." />
                      </CardContent>
                    </Card>

                    <Card className="border-t-4 border-t-orange-500">
                      <CardHeader className="pb-2">
                         <CardTitle className="text-base">Системы под стрессом</CardTitle>
                         <CardDescription className="text-xs">Дисбалансы систем</CardDescription>
                      </CardHeader>
                      <CardContent>
                         <Textarea className="bg-slate-50 min-h-[100px]" placeholder="Введите данные..." />
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="border-t-4 border-t-emerald-500 bg-emerald-50/30">
                    <CardHeader className="pb-2">
                       <CardTitle className="text-base">Терапевтические цели</CardTitle>
                       <CardDescription className="text-xs">Стратегия восстановления</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <Textarea className="bg-white min-h-[120px]" placeholder="Опишите основные цели терапии..." />
                    </CardContent>
                  </Card>

                  <div className="flex justify-end">
                    <Button className="bg-[#0E8C8C] hover:bg-[#0C7A7A]">
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Сохранить анализ
                    </Button>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="overview" className="mt-6 space-y-6">
                <Card className="border-l-4 border-l-primary">
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-lg">Активный протокол</CardTitle>
                      {activeProtocol ? <Badge className="bg-emerald-100 text-emerald-800">Активен</Badge> : <Button size="sm" onClick={() => setLocation("/protocols")}>Создать</Button>}
                    </div>
                  </CardHeader>
                  {activeProtocol && (
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <h4 className="text-sm font-medium flex items-center gap-2 text-muted-foreground"><Pill className="h-4 w-4" /> БАДы</h4>
                          <ul className="text-sm space-y-1">
                            {activeProtocol.items.filter(i => i.type === 'supplement').map(item => (
                              <li key={item.id} className="flex justify-between border-b border-dashed py-1 last:border-0"><span>{item.name}</span><span className="text-muted-foreground">{item.dosage}</span></li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  )}
                </Card>
              </TabsContent>

              <TabsContent value="notes" className="mt-6 space-y-4">
                <div className="flex justify-between items-center bg-white p-4 rounded-xl border">
                   <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="text-amber-700 bg-amber-50" onClick={() => { setIsAddingNote(true); setNewNoteType('internal'); }}><EyeOff className="mr-2 h-4 w-4" /> Внутренняя</Button>
                      <Button size="sm" variant="outline" className="text-blue-700 bg-blue-50" onClick={() => { setIsAddingNote(true); setNewNoteType('public'); }}><Eye className="mr-2 h-4 w-4" /> Примечание</Button>
                   </div>
                </div>

                {isAddingNote && (
                  <Card className={`border-2 ${newNoteType === 'public' ? 'border-blue-200 bg-blue-50/10' : 'border-amber-200 bg-amber-50/10'}`}>
                    <CardHeader className="py-3 px-4">
                      <CardTitle className="text-sm">{newNoteType === 'public' ? 'Публичное примечание' : 'Внутренняя заметка'}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 p-4">
                      <Textarea value={newNoteText} onChange={(e) => setNewNoteText(e.target.value)} placeholder="Введите текст..." className="min-h-[100px]" />
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm" onClick={() => setIsAddingNote(false)}>Отмена</Button>
                        <Button size="sm" onClick={handleAddNote}>Сохранить</Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                <div className="space-y-4">
                  {notes.map(note => (
                    <Card key={note.id} className={note.type === 'internal' ? 'bg-amber-50/30' : ''}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                           <Badge variant={note.type === 'internal' ? 'outline' : 'secondary'} className={note.type === 'internal' ? 'border-amber-200 text-amber-700' : ''}>
                             {note.type === 'internal' ? 'Внутренняя' : 'Примечание'}
                           </Badge>
                           <span className="text-xs text-muted-foreground">{note.date}</span>
                        </div>
                        <p className="text-sm leading-relaxed">{note.text}</p>
                        <div className="mt-3 flex items-center justify-between text-[10px] text-muted-foreground uppercase font-medium">
                           <span>Автор: {note.author}</span>
                           <Button variant="ghost" size="icon" className="h-6 w-6"><Trash2 className="h-3.5 w-3.5" /></Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
