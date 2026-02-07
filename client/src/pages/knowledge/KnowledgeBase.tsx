import { useState } from "react";
import { Link } from "wouter";
import { 
  ArrowLeft, 
  Plus, 
  Search, 
  BookOpen, 
  Play, 
  Headphones, 
  FileText, 
  Edit2, 
  Trash2, 
  Save, 
  Upload,
  Video,
  Music,
  File,
  Loader2
} from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Lesson } from "@shared/schema";

type LessonForm = Partial<Lesson> & { files?: { name: string; url: string }[] };

export default function KnowledgeBase() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [currentLesson, setCurrentLesson] = useState<LessonForm>({});

  const { data: lessons = [], isLoading } = useQuery<Lesson[]>({
    queryKey: ["/api/lessons"],
  });

  const createMutation = useMutation({
    mutationFn: async (data: LessonForm) => {
      await apiRequest("POST", "/api/lessons", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/lessons"] });
      toast({ title: "Урок создан" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: LessonForm }) => {
      await apiRequest("PATCH", `/api/lessons/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/lessons"] });
      toast({ title: "Урок обновлен" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/lessons/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/lessons"] });
      toast({ title: "Урок удален" });
    },
  });

  const filteredLessons = lessons.filter(l => 
    l.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    l.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSave = () => {
    if (!currentLesson.title || !currentLesson.category) {
      toast({ title: "Ошибка", description: "Заполните обязательные поля", variant: "destructive" });
      return;
    }

    if (currentLesson.id) {
      updateMutation.mutate({ id: currentLesson.id, data: currentLesson });
    } else {
      createMutation.mutate(currentLesson);
    }
    setIsEditing(false);
    setCurrentLesson({});
  };

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  const handleEdit = (lesson: Lesson) => {
    setCurrentLesson({ ...lesson });
    setIsEditing(true);
  };

  const handleCreate = () => {
    setCurrentLesson({ 
      title: "", 
      category: "Общее", 
      content: "", 
      files: [] 
    });
    setIsEditing(true);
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
      <div className="space-y-6 h-[calc(100vh-8rem)] flex flex-col">
        <div className="flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">База знаний</h1>
              <p className="text-sm text-muted-foreground">Управление уроками и материалами для клиентов</p>
            </div>
          </div>
          <Button onClick={handleCreate}>
            <Plus className="mr-2 h-4 w-4" />
            Добавить урок
          </Button>
        </div>

        <div className="flex-1 grid grid-cols-12 gap-6 min-h-0">
          <Card className="col-span-4 flex flex-col h-full border-r shadow-none rounded-none md:rounded-lg overflow-hidden">
            <div className="p-4 border-b">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Поиск уроков..." 
                  className="pl-9 bg-muted/30" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-2">
              {filteredLessons.map((lesson) => (
                <div 
                  key={lesson.id} 
                  className="group flex flex-col gap-2 p-3 rounded-md border bg-card hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors"
                  onClick={() => handleEdit(lesson)}
                >
                  <div className="flex justify-between items-start">
                    <h4 className="font-medium text-sm line-clamp-2">{lesson.title}</h4>
                    <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100" onClick={(e) => { e.stopPropagation(); handleDelete(lesson.id); }}>
                      <Trash2 className="h-3.5 w-3.5 text-destructive" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Badge variant="secondary" className="text-[10px] h-5">{lesson.category}</Badge>
                    {lesson.videoUrl && <Video className="h-3 w-3" />}
                    {lesson.audioUrl && <Music className="h-3 w-3" />}
                    {lesson.files && (lesson.files as any[]).length > 0 && <File className="h-3 w-3" />}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="col-span-8 h-full bg-muted/10 shadow-inner overflow-y-auto">
            {isEditing ? (
              <CardContent className="p-6 space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Название урока</Label>
                    <Input 
                      value={currentLesson.title} 
                      onChange={(e) => setCurrentLesson({...currentLesson, title: e.target.value})}
                      placeholder="Например: Урок 1. Важность сна"
                      className="text-lg font-medium"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Категория</Label>
                      <Input 
                        value={currentLesson.category} 
                        onChange={(e) => setCurrentLesson({...currentLesson, category: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Ссылка на видео</Label>
                      <div className="relative">
                        <Video className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input 
                          value={currentLesson.videoUrl || ""} 
                          onChange={(e) => setCurrentLesson({...currentLesson, videoUrl: e.target.value})}
                          placeholder="https://youtube.com/..."
                          className="pl-9"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Аудио и Файлы</Label>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="relative">
                        <Headphones className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input 
                          value={currentLesson.audioUrl || ""} 
                          onChange={(e) => setCurrentLesson({...currentLesson, audioUrl: e.target.value})}
                          placeholder="Ссылка на аудио..."
                          className="pl-9"
                        />
                      </div>
                      <Button variant="outline" className="w-full">
                        <Upload className="mr-2 h-4 w-4" />
                        Загрузить файл
                      </Button>
                    </div>
                    {currentLesson.files && (currentLesson.files as any[]).length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {(currentLesson.files as any[]).map((f: any, idx: number) => (
                          <Badge key={idx} variant="outline" className="pl-1 pr-2 py-1 flex items-center gap-1">
                            <FileText className="h-3 w-3" /> {f.name}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>Текст урока</Label>
                    <Textarea 
                      value={currentLesson.content || ""} 
                      onChange={(e) => setCurrentLesson({...currentLesson, content: e.target.value})}
                      placeholder="Введите содержание урока..."
                      className="min-h-[300px]"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-4">
                    <Button variant="ghost" onClick={() => setIsEditing(false)}>Отмена</Button>
                    <Button onClick={handleSave}>Сохранить урок</Button>
                  </div>
                </div>
              </CardContent>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground p-12">
                <BookOpen className="h-16 w-16 mb-4 opacity-20" />
                <h3 className="text-xl font-medium mb-2">Выберите урок для редактирования</h3>
                <p>Или создайте новый, чтобы пополнить базу знаний.</p>
                <Button onClick={handleCreate} className="mt-6" variant="outline">
                  <Plus className="mr-2 h-4 w-4" />
                  Создать урок
                </Button>
              </div>
            )}
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
