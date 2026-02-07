import { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  ArrowLeft, 
  Search, 
  Video, 
  Headphones, 
  FileText, 
  Play,
  Clock,
  CheckCircle2,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useQuery } from "@tanstack/react-query";
import type { Client, Lesson } from "@shared/schema";

export default function ClientKnowledgeBase() {
  const [location, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const { data: clients = [], isLoading: isLoadingClients } = useQuery<Client[]>({
    queryKey: ["/api/clients"],
  });

  const { data: lessons = [], isLoading: isLoadingLessons } = useQuery<Lesson[]>({
    queryKey: ["/api/lessons"],
  });
  
  const client = clients.find(c => c.id === "pat-1") || clients[0];
  
  const accessibleLessons = client ? lessons.filter(l => 
    client.accessibleLessons?.includes(l.id)
  ) : [];

  const filteredLessons = accessibleLessons.filter(l => 
    l.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    l.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoadingClients || isLoadingLessons) {
    return (
      <div className="min-h-screen bg-slate-50 font-sans flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      <header className="sticky top-0 z-30 bg-white border-b px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/client">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="font-bold text-lg">База знаний</h1>
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 space-y-6">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Поиск по урокам..." 
            className="pl-9 bg-white shadow-sm border-slate-200" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="space-y-4">
          {filteredLessons.length > 0 ? (
            filteredLessons.map((lesson) => (
              <Card 
                key={lesson.id} 
                className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer border-slate-200"
                onClick={() => setSelectedLesson(lesson)}
              >
                <CardContent className="p-0 flex flex-col sm:flex-row">
                  <div className="bg-slate-100 sm:w-32 h-32 sm:h-auto flex items-center justify-center shrink-0">
                    {lesson.videoUrl ? (
                      <div className="h-12 w-12 rounded-full bg-white/80 flex items-center justify-center text-primary shadow-sm">
                        <Play className="h-5 w-5 ml-1" />
                      </div>
                    ) : (
                      <FileText className="h-10 w-10 text-slate-300" />
                    )}
                  </div>
                  
                  <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex justify-between items-start gap-2 mb-1">
                        <Badge variant="secondary" className="text-[10px] uppercase tracking-wider text-muted-foreground bg-slate-100 hover:bg-slate-100">
                          {lesson.category}
                        </Badge>
                        <div className="flex gap-1">
                          {lesson.videoUrl && <Video className="h-3 w-3 text-muted-foreground" />}
                          {lesson.audioUrl && <Headphones className="h-3 w-3 text-muted-foreground" />}
                          {lesson.files && (lesson.files as any[]).length > 0 && <FileText className="h-3 w-3 text-muted-foreground" />}
                        </div>
                      </div>
                      <h3 className="font-bold text-base leading-tight">{lesson.title}</h3>
                    </div>
                    
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><CheckCircle2 className="h-3 w-3 text-emerald-500" /> Доступ открыт</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> 15 мин</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="text-center py-12">
              <div className="h-16 w-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                <Search className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-medium text-slate-900">Уроки не найдены</h3>
              <p className="text-sm text-muted-foreground mt-1 max-w-xs mx-auto">
                {searchTerm ? "Попробуйте изменить запрос" : "У вас пока нет доступных уроков. Специалист откроет доступ по мере прохождения программы."}
              </p>
            </div>
          )}
        </div>
      </main>

      <Dialog open={!!selectedLesson} onOpenChange={(open) => !open && setSelectedLesson(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedLesson && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Badge>{selectedLesson.category}</Badge>
                </div>
                <DialogTitle className="text-xl">{selectedLesson.title}</DialogTitle>
              </DialogHeader>
              
              <div className="space-y-6 pt-2">
                {selectedLesson.videoUrl && (
                  <div className="aspect-video bg-slate-900 rounded-lg flex items-center justify-center text-white/50 relative overflow-hidden group">
                     <Play className="h-12 w-12 text-white opacity-80 group-hover:opacity-100 transition-opacity" />
                     <p className="absolute bottom-4 text-xs font-medium">Видео плеер (заглушка)</p>
                  </div>
                )}

                <div className="prose prose-sm max-w-none text-slate-600">
                  <p>{selectedLesson.content}</p>
                </div>

                {(selectedLesson.files && (selectedLesson.files as any[]).length > 0) && (
                  <div className="bg-slate-50 rounded-lg p-4 space-y-3">
                    <h4 className="font-medium text-sm flex items-center gap-2">
                      <FileText className="h-4 w-4" /> Материалы к уроку
                    </h4>
                    <div className="grid gap-2">
                      {(selectedLesson.files as any[]).map((file: any, idx: number) => (
                        <a key={idx} href={file.url} className="flex items-center gap-3 p-2 bg-white rounded border hover:border-primary/50 transition-colors text-sm">
                          <div className="h-8 w-8 bg-red-50 text-red-500 rounded flex items-center justify-center shrink-0">
                            <FileText className="h-4 w-4" />
                          </div>
                          <span className="flex-1 truncate">{file.name}</span>
                          <Button variant="ghost" size="sm" className="h-6 text-xs">Скачать</Button>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
