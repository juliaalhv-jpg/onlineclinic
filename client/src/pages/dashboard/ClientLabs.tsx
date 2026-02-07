import { 
  ArrowLeft, 
  UploadCloud, 
  FileText, 
  Download, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  HardDrive
} from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

// Initial Mock data
const INITIAL_RECOMMENDED = [
  {
    id: 1,
    date: "06.02.2024",
    title: "Щитовидная железа (Скрининг)",
    status: "pending", 
    items: ["ТТГ", "Т4 свободный", "Анти-ТПО"],
    clinicNote: "Сдать натощак, до 10:00 утра."
  },
  {
    id: 2,
    date: "06.02.2024",
    title: "Контроль анемии",
    status: "pending",
    items: ["Ферритин", "ОАК", "Железо сывороточное"],
    clinicNote: "За 24 часа исключить интенсивные тренировки."
  }
];

const UPLOADED_ANALYSES = [
  {
    id: 101,
    date: "15.01.2024",
    title: "Биохимия крови",
    file: "biochemistry_jan24.pdf",
    status: "processed", 
    comment: "Все показатели в норме, кроме холестерина."
  },
  {
    id: 102,
    date: "15.01.2024",
    title: "Витамин D",
    file: "vit_d_jan24.pdf",
    status: "processed",
    comment: "Дефицит восполнен."
  }
];

export default function ClientLabs() {
  const [recommendedAnalyses, setRecommendedAnalyses] = useState(INITIAL_RECOMMENDED);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Load simulation data from localStorage
    const saved = localStorage.getItem('mock_patient_analyses');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Merge with initial, ensuring no duplicates by ID if logic permits, 
      // but simpler to just append or replace. For this prototype, let's prepend.
      setRecommendedAnalyses([...parsed, ...INITIAL_RECOMMENDED]);
    }
  }, []);

  const handleFileUpload = () => {
    toast({
      title: "Файл загружен",
      description: "Ваш анализ успешно отправлен на обработку.",
    });
    setIsUploadOpen(false);
  };

  const handleYandexDiskImport = () => {
    toast({
      title: "Импорт из Яндекс.Диск",
      description: "Открывается окно авторизации Яндекс...",
    });
    // In a real app, this would redirect to OAuth
    setTimeout(() => {
       setIsUploadOpen(false);
       toast({
         title: "Успешно",
         description: "Файл 'analizy_fevral.pdf' импортирован.",
       });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b px-4 h-16 flex items-center gap-4">
        <Link href="/dashboard/client">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5 text-muted-foreground" />
          </Button>
        </Link>
        <h1 className="text-xl font-bold">Мои анализы</h1>
      </header>

      <main className="max-w-3xl mx-auto p-4 space-y-6">
        
        {/* Section 1: Recommended Analyses (Assignments) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Назначения врача
            </h2>
            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
              {recommendedAnalyses.filter(i => i.status === 'pending').length} новых
            </Badge>
          </div>

          <div className="grid gap-4">
            {recommendedAnalyses.map(item => (
              <Card key={item.id} className="border-l-4 border-l-primary">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">Назначено: {item.date}</div>
                      <CardTitle className="text-base">{item.title}</CardTitle>
                    </div>
                    <Button size="sm" variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      Скачать направление
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="bg-slate-50 p-3 rounded-md mb-3 text-sm">
                    <span className="font-medium">Список показателей:</span> {item.items.join(", ")}
                  </div>
                  {item.clinicNote && (
                    <div className="flex gap-2 text-xs text-amber-700 bg-amber-50 p-2 rounded border border-amber-100 items-start">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{item.clinicNote}</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* Section 2: Uploaded / History */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Clock className="h-5 w-5 text-slate-500" />
              История и загрузка
            </h2>
            
            <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
              <DialogTrigger asChild>
                <Button>
                  <UploadCloud className="mr-2 h-4 w-4" />
                  Загрузить результат
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Загрузка анализов</DialogTitle>
                  <DialogDescription>
                    Выберите способ загрузки файла с результатами.
                  </DialogDescription>
                </DialogHeader>
                
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label>Загрузить файл с устройства</Label>
                    <div className="flex gap-2">
                      <Input type="file" className="cursor-pointer" />
                      <Button onClick={handleFileUpload}>Загрузить</Button>
                    </div>
                  </div>
                  
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-background px-2 text-muted-foreground">ИЛИ</span>
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label>Импорт из облака</Label>
                    <Button variant="outline" className="w-full justify-start h-12" onClick={handleYandexDiskImport}>
                      <div className="h-6 w-6 mr-3 rounded bg-red-500 text-white flex items-center justify-center font-bold text-[10px]">Ya</div>
                      <div className="flex flex-col items-start">
                        <span className="font-medium">Яндекс.Диск</span>
                        <span className="text-[10px] text-muted-foreground">Подключить аккаунт и выбрать файл</span>
                      </div>
                    </Button>
                    <Button variant="outline" className="w-full justify-start h-12" disabled>
                      <HardDrive className="h-5 w-5 mr-3 text-blue-500" />
                      <div className="flex flex-col items-start">
                        <span className="font-medium">Google Drive</span>
                        <span className="text-[10px] text-muted-foreground">Скоро будет доступно</span>
                      </div>
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
             <CardHeader className="pb-3 border-b bg-muted/5">
               <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Архив анализов</CardTitle>
             </CardHeader>
             <CardContent className="p-0">
               <div className="divide-y">
                 {UPLOADED_ANALYSES.map(item => (
                   <div key={item.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                     <div className="flex items-center gap-4">
                       <div className="h-10 w-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center">
                         <CheckCircle2 className="h-5 w-5" />
                       </div>
                       <div>
                         <h4 className="font-medium text-sm">{item.title}</h4>
                         <div className="flex gap-2 text-xs text-muted-foreground">
                           <span>{item.date}</span>
                           <span>•</span>
                           <span>{item.file}</span>
                         </div>
                       </div>
                     </div>
                     <Button variant="ghost" size="sm" className="text-blue-600">
                       Смотреть
                     </Button>
                   </div>
                 ))}
               </div>
             </CardContent>
          </Card>
        </section>

      </main>
    </div>
  );
}
