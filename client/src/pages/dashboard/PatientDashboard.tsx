import { 
  LayoutDashboard, 
  LogOut, 
  Activity, 
  FileText, 
  MessageCircle, 
  Calendar,
  ChevronRight,
  Clock,
  ClipboardList,
  ShieldCheck,
  Utensils,
  BookOpen,
  Loader2
} from "lucide-react";
import { Link, useLocation } from "wouter";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useQuery } from "@tanstack/react-query";
import type { Client, Protocol, Lesson } from "@shared/schema";

export default function ClientDashboard() {
  const [location, setLocation] = useLocation();

  const { data: clients = [], isLoading: isLoadingClients } = useQuery<Client[]>({
    queryKey: ["/api/clients"],
  });

  const { data: protocols = [] } = useQuery<Protocol[]>({
    queryKey: ["/api/protocols"],
  });

  const { data: lessons = [] } = useQuery<Lesson[]>({
    queryKey: ["/api/lessons"],
  });

  const client = clients.find(c => c.id === "pat-1") || clients[0];
  const protocol = client ? protocols.find(p => p.clientId === client.id) : undefined;
  
  const accessibleLessons = client ? lessons.filter(l => 
    client.accessibleLessons?.includes(l.id)
  ) : [];

  if (isLoadingClients || !client) {
    return (
      <div className="min-h-screen bg-slate-50 font-sans flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <header className="sticky top-0 z-30 bg-white border-b px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-xl text-primary">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
            <span className="text-lg">+</span>
          </div>
          <span className="hidden sm:inline">Онлайн КЛИНИКА</span>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => setLocation("/dashboard/client/legal")} className="hidden sm:flex">
            <ShieldCheck className="mr-2 h-4 w-4" />
            Документы
          </Button>
          <div className="flex items-center gap-2">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium">{client.fullName}</p>
              <p className="text-xs text-muted-foreground">Клиент</p>
            </div>
            <Avatar className="h-8 w-8">
              <AvatarImage src={client.avatar || undefined} />
              <AvatarFallback>АИ</AvatarFallback>
            </Avatar>
          </div>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/">
              <LogOut className="h-5 w-5 text-muted-foreground" />
            </Link>
          </Button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 space-y-6 pb-20">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">Моё здоровье</h1>
          <p className="text-muted-foreground">Сегодня, 6 Февраля. У вас 4 задания на день.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 h-auto md:h-40">
          <Card className="flex-[2] border-none shadow-md bg-gradient-to-br from-primary to-emerald-600 text-white flex flex-col justify-center">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold">Дневной план</h3>
                  <p className="text-emerald-100 text-sm">Выполнено 50% задач</p>
                </div>
                <div className="h-10 w-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center font-bold">50%</div>
              </div>
              <Progress value={50} className="h-2 bg-black/20" />
            </CardContent>
          </Card>

          <Card 
            className="flex-1 hover:shadow-md cursor-pointer border-l-4 border-l-purple-500 transition-all hover:scale-[1.02] active:scale-[0.98] flex flex-col justify-center bg-white"
            onClick={() => setLocation("/dashboard/client/questionnaire")}
          >
            <CardContent className="p-6 flex flex-col items-center justify-center text-center space-y-3">
              <div className="h-12 w-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center">
                <ClipboardList className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">АНКЕТА</h3>
                <p className="text-xs text-muted-foreground">Заполнить опросник здоровья</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="hover:shadow-md cursor-pointer transition-all" onClick={() => setLocation("/dashboard/client/labs")}><CardContent className="p-4 flex flex-col items-center justify-center h-32 space-y-2"><div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center"><FileText className="h-5 w-5" /></div><span className="font-medium text-sm text-center">Мои анализы</span></CardContent></Card>
          <Card className="hover:shadow-md cursor-pointer transition-all" onClick={() => setLocation("/dashboard/client/diary")}><CardContent className="p-4 flex flex-col items-center justify-center h-32 space-y-2"><div className="h-10 w-10 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center"><Utensils className="h-5 w-5" /></div><span className="font-medium text-sm text-center">Дневник питания</span></CardContent></Card>
          <Card className="hover:shadow-md cursor-pointer transition-all"><CardContent className="p-4 flex flex-col items-center justify-center h-32 space-y-2"><div className="h-10 w-10 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center"><MessageCircle className="h-5 w-5" /></div><span className="font-medium text-sm text-center">Чат</span></CardContent></Card>
          <Card className="hover:shadow-md cursor-pointer transition-all md:hidden" onClick={() => setLocation("/dashboard/client/legal")}><CardContent className="p-4 flex flex-col items-center justify-center h-32 space-y-2"><div className="h-10 w-10 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center"><ShieldCheck className="h-5 w-5" /></div><span className="font-medium text-sm text-center">Документы</span></CardContent></Card>
          
           <Card className="hidden md:flex hover:shadow-md cursor-pointer transition-all flex-col justify-center" onClick={() => setLocation("/dashboard/client/knowledge")}>
            <CardContent className="p-4 flex flex-col items-center justify-center h-32 space-y-2">
              <div className="h-10 w-10 bg-cyan-50 text-cyan-600 rounded-full flex items-center justify-center">
                <BookOpen className="h-5 w-5" />
              </div>
              <span className="font-medium text-sm text-center">База знаний</span>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col md:flex-row gap-4">
           <Card className="flex-1 md:w-1/3">
             <CardHeader className="pb-2">
               <CardTitle className="text-lg flex items-center gap-2">
                 <MessageCircle className="h-5 w-5" /> Чат со специалистом
               </CardTitle>
             </CardHeader>
             <CardContent className="h-48 flex items-center justify-center bg-muted/5 rounded-lg m-4 mt-0 border border-dashed text-muted-foreground text-sm">
                Нет новых сообщений
             </CardContent>
           </Card>

           <Card className="flex-[2] flex flex-col">
             <CardHeader className="pb-2">
               <CardTitle className="text-lg flex items-center gap-2">
                 <BookOpen className="h-5 w-5" /> Мои уроки
               </CardTitle>
             </CardHeader>
             <CardContent className="flex-1">
               {accessibleLessons.length > 0 ? (
                 <div className="grid gap-3">
                   {accessibleLessons.map(lesson => (
                     <div key={lesson.id} className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors cursor-pointer group">
                       <div className="flex items-center gap-3">
                         <div className="h-8 w-8 rounded-full bg-cyan-100 text-cyan-700 flex items-center justify-center shrink-0">
                           <BookOpen className="h-4 w-4" />
                         </div>
                         <div>
                           <p className="font-medium text-sm group-hover:text-primary transition-colors">{lesson.title}</p>
                           <p className="text-xs text-muted-foreground">{lesson.category}</p>
                         </div>
                       </div>
                       <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                         <ChevronRight className="h-4 w-4" />
                       </Button>
                     </div>
                   ))}
                 </div>
               ) : (
                 <div className="h-full flex flex-col items-center justify-center text-muted-foreground text-sm p-4">
                   <p>У вас пока нет доступных уроков.</p>
                 </div>
               )}
             </CardContent>
           </Card>
        </div>

        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Активный протокол</h2>
          <Card>
            <CardHeader className="pb-3 border-b bg-muted/10">
              <CardTitle className="text-base">{protocol?.title || "Базовый протокол"}</CardTitle>
            </CardHeader>
            <CardContent className="p-0 divide-y">
              {protocol?.items?.slice(0, 3).map((item: any) => (
                <div key={item.id} className="flex items-center p-4 gap-3">
                  <div className={`h-8 w-8 rounded-full border flex items-center justify-center ${item.type === 'supplement' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'}`}>
                    {item.type === 'supplement' ? <Activity className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                  </div>
                  <div className="flex-1 min-w-0"><p className="font-medium text-sm">{item.name}</p><p className="text-xs text-muted-foreground">{item.dosage}</p></div>
                  <input type="checkbox" className="h-5 w-5 rounded border-gray-300 text-primary" />
                </div>
              ))}
              <div className="p-3 bg-muted/5"><Button variant="ghost" size="sm" className="w-full text-muted-foreground">Все назначения <ChevronRight className="ml-1 h-3 w-3" /></Button></div>
            </CardContent>
          </Card>
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t flex md:hidden items-center justify-around z-40">
        <Button variant="ghost" className="flex flex-col gap-1 py-2 text-primary"><Activity className="h-5 w-5" /><span className="text-[10px]">План</span></Button>
        <Button variant="ghost" className="flex flex-col gap-1 py-2 text-muted-foreground"><Calendar className="h-5 w-5" /><span className="text-[10px]">Календарь</span></Button>
        <Button variant="ghost" className="flex flex-col gap-1 py-2 text-muted-foreground"><MessageCircle className="h-5 w-5" /><span className="text-[10px]">Чат</span></Button>
      </nav>
    </div>
  );
}
