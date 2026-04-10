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
  Utensils,
  Loader2
} from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Link, useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Client, Protocol, Lesson, ClientNote, LabResult } from "@shared/schema";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

import { QuestionnaireReview } from "./components/QuestionnaireReview";
import { AddAnalysisDialog } from "./components/AddAnalysisDialog";

export default function ClientDetails() {
  const { id } = useParams();
  const [_, setLocation] = useLocation();
  const { toast } = useToast();

  const { data: client, isLoading: isClientLoading } = useQuery<Client>({
    queryKey: [`/api/clients/${id}`],
  });

  const { data: protocols = [] } = useQuery<Protocol[]>({
    queryKey: [`/api/protocols/client/${id}`],
  });

  const { data: lessons = [] } = useQuery<Lesson[]>({
    queryKey: ["/api/lessons"],
  });

  const { data: notes = [], isLoading: isNotesLoading } = useQuery<ClientNote[]>({
    queryKey: [`/api/notes/${id}`],
  });

  const { data: labResults = [] } = useQuery<LabResult[]>({
    queryKey: [`/api/labs/client/${id}`],
  });

  const getBiomarkerTrend = (markerName: string, currentIndex: number) => {
    const sorted = [...labResults].sort((a, b) => a.date.localeCompare(b.date));
    if (currentIndex <= 0 || currentIndex >= sorted.length) return null;
    const current = (sorted[currentIndex].biomarkerValues as any[])?.find((b: any) => b.name === markerName);
    const previous = (sorted[currentIndex - 1].biomarkerValues as any[])?.find((b: any) => b.name === markerName);
    if (!current || !previous) return null;
    if (current.value > previous.value) return "up";
    if (current.value < previous.value) return "down";
    return "stable";
  };

  const activeProtocol = protocols.find(p => p.status === "active");

  const [activeTab, setActiveTab] = useState("anketa");
  const [isAnalysisDialogOpen, setIsAnalysisDialogOpen] = useState(false);
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [newNoteText, setNewNoteText] = useState("");
  const [newNoteType, setNewNoteType] = useState('public');

  const addNoteMutation = useMutation({
    mutationFn: async (data: { clientId: string; type: string; text: string; date: string; author: string }) => {
      await apiRequest("POST", "/api/notes", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/notes/${id}`] });
      setNewNoteText("");
      setIsAddingNote(false);
      toast({ title: "Заметка добавлена" });
    },
  });

  const deleteNoteMutation = useMutation({
    mutationFn: async (noteId: string) => {
      await apiRequest("DELETE", `/api/notes/${noteId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/notes/${id}`] });
      toast({ title: "Заметка удалена" });
    },
  });

  const updateClientMutation = useMutation({
    mutationFn: async (data: Partial<Client>) => {
      await apiRequest("PATCH", `/api/clients/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/clients/${id}`] });
    },
  });

  const handleAddNote = () => {
    if (!newNoteText.trim()) return;
    addNoteMutation.mutate({
      clientId: id!,
      type: newNoteType,
      text: newNoteText,
      date: new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }),
      author: "Александр Иванов",
    });
  };

  const handleAction = (label: string, route?: string) => {
    if (label === "Добавить анализ") {
      setIsAnalysisDialogOpen(true);
      return;
    }

    if (label === "Анкета") {
      setActiveTab("anketa");
      return;
    }

    if (label === "Урок") {
      setActiveTab("knowledge");
      return;
    }

    if (route) {
      setLocation(route);
    } else {
      toast({
        title: "Действие: " + label,
        description: "Функционал в разработке для данного прототипа.",
      });
    }
  };

  const handleToggleLesson = (lessonId: string) => {
    if (!client) return;
    const current = client.accessibleLessons || [];
    const updated = current.includes(lessonId)
      ? current.filter(lid => lid !== lessonId)
      : [...current, lessonId];
    updateClientMutation.mutate({ accessibleLessons: updated });
    toast({ title: "Доступ обновлен" });
  };

  if (isClientLoading || !client) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center py-24">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        
        <AddAnalysisDialog 
          open={isAnalysisDialogOpen} 
          onOpenChange={setIsAnalysisDialogOpen} 
          clientName={client.fullName}
        />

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

        <div className="flex flex-col lg:flex-row gap-6 items-start">
          <Card className="w-full lg:w-80 shrink-0">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <Avatar className="h-24 w-24 mb-4 border-4 border-muted/20">
                  <AvatarImage src={client.avatar ?? undefined} />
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
            <Tabs value={activeTab} onValueChange={(val) => {
              if (val === "overview") {
                setActiveTab("anketa");
                setTimeout(() => {
                  const el = document.getElementById("synopsis-section");
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                }, 100);
              } else {
                setActiveTab(val);
              }
            }} className="w-full">
              <TabsList className="w-full justify-start h-12 bg-background border-b rounded-none p-0 gap-6 overflow-x-auto scrollbar-hide">
                {["overview", "profile", "notes", "anketa", "labs", "protocols", "knowledge", "timeline", "chat"].map((tab) => (
                  <TabsTrigger 
                    key={tab}
                    value={tab} 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary px-0 py-3 uppercase text-[10px] font-bold tracking-wider"
                  >
                    {tab === 'overview' ? 'Синопсис' : tab === 'profile' ? 'Профиль' : tab === 'notes' ? 'Примечания' : tab === 'anketa' ? 'Анкета' : tab === 'labs' ? 'Анализы' : tab === 'protocols' ? 'Протоколы' : tab === 'knowledge' ? 'База знаний' : tab === 'timeline' ? 'Таймлайн' : 'Чат'}
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="knowledge" className="mt-6 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Доступ к базе знаний</CardTitle>
                    <CardDescription>Отметьте уроки, которые должны быть доступны клиенту в личном кабинете.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      {lessons.map((lesson) => {
                        const hasAccess = (client.accessibleLessons || []).includes(lesson.id);
                        return (
                          <div key={lesson.id} className="flex items-center justify-between p-4 rounded-lg border bg-card">
                            <div className="flex items-center gap-4">
                              <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${hasAccess ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                                <BookOpen className="h-5 w-5" />
                              </div>
                              <div>
                                <h4 className="font-medium text-sm">{lesson.title}</h4>
                                <div className="flex items-center gap-2 mt-1">
                                  <Badge variant="outline" className="text-[10px]">{lesson.category}</Badge>
                                  {lesson.videoUrl && <Badge variant="secondary" className="text-[10px] flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> Видео</Badge>}
                                </div>
                              </div>
                            </div>
                            <Switch 
                              checked={hasAccess}
                              onCheckedChange={() => handleToggleLesson(lesson.id)}
                            />
                          </div>
                        );
                      })}
                      
                      {lessons.length === 0 && (
                        <div className="text-center py-12 text-muted-foreground">
                          <p>База знаний пуста. Добавьте уроки в разделе "База знаний".</p>
                          <Button variant="link" onClick={() => setLocation("/knowledge")}>Перейти к управлению</Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="labs" className="mt-6 space-y-4">
                {labResults.length === 0 ? (
                  <div className="text-center py-16 text-muted-foreground border-2 border-dashed rounded-xl">
                    <Activity className="h-10 w-10 mx-auto mb-3 opacity-20" />
                    <p className="text-sm">Нет загруженных анализов</p>
                    <Button variant="link" onClick={() => setIsAnalysisDialogOpen(true)}>
                      Добавить анализ
                    </Button>
                  </div>
                ) : (
                  (() => {
                    const sorted = [...labResults].sort((a, b) => b.date.localeCompare(a.date));
                    return sorted.map((lab, idx) => {
                      const sortedAsc = [...labResults].sort((a, b) => a.date.localeCompare(b.date));
                      const ascIdx = sortedAsc.findIndex(l => l.id === lab.id);
                      const values = (lab.biomarkerValues as any[]) ?? [];
                      return (
                        <Card key={lab.id}>
                          <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                              <div>
                                <CardTitle className="text-base">{lab.name}</CardTitle>
                                <CardDescription>{lab.date}</CardDescription>
                              </div>
                              <div className="flex items-center gap-2">
                                <Badge variant={lab.status === "normal" ? "default" : lab.status === "pending" ? "secondary" : "destructive"}>
                                  {lab.status === "normal" ? "В норме" : lab.status === "pending" ? "Ожидание" : lab.status}
                                </Badge>
                                {lab.url && (
                                  <a href={lab.url} target="_blank" rel="noopener noreferrer">
                                    <Button variant="outline" size="sm" className="h-7 text-xs">Открыть файл</Button>
                                  </a>
                                )}
                              </div>
                            </div>
                          </CardHeader>
                          {values.length > 0 && (
                            <CardContent>
                              <div className="space-y-2">
                                {values.map((bm: any) => {
                                  const trend = getBiomarkerTrend(bm.name, ascIdx);
                                  const isOutOfRange = bm.normalMin !== undefined && bm.normalMax !== undefined
                                    ? bm.value < bm.normalMin || bm.value > bm.normalMax
                                    : false;
                                  return (
                                    <div key={bm.name} className={`flex items-center justify-between p-2 rounded-lg text-sm ${isOutOfRange ? 'bg-destructive/5 border border-destructive/20' : 'bg-muted/30'}`}>
                                      <span className="font-medium">{bm.name}</span>
                                      <div className="flex items-center gap-3">
                                        <span className={isOutOfRange ? "text-destructive font-bold" : ""}>{bm.value} {bm.unit}</span>
                                        {bm.normalMin !== undefined && bm.normalMax !== undefined && (
                                          <span className="text-xs text-muted-foreground">({bm.normalMin}–{bm.normalMax})</span>
                                        )}
                                        {trend === "up" && <TrendingUp className="h-4 w-4 text-destructive" title="Рост" />}
                                        {trend === "down" && <TrendingDown className="h-4 w-4 text-emerald-600" title="Снижение" />}
                                        {trend === "stable" && <Minus className="h-4 w-4 text-muted-foreground" title="Без изменений" />}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </CardContent>
                          )}
                        </Card>
                      );
                    });
                  })()
                )}
              </TabsContent>

              <TabsContent value="anketa" className="mt-6">
                <QuestionnaireReview />
              </TabsContent>

              <TabsContent value="protocols" className="mt-6 space-y-6">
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
                            {activeProtocol.items?.filter((i: any) => i.type === 'supplement').map((item: any) => (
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
                        <Button size="sm" onClick={handleAddNote} disabled={addNoteMutation.isPending}>
                          {addNoteMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                          Сохранить
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {isNotesLoading ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                  </div>
                ) : (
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
                             <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => deleteNoteMutation.mutate(note.id)}>
                               <Trash2 className="h-3.5 w-3.5" />
                             </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
