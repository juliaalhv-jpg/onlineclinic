import { 
  LogOut, 
  Calendar, 
  FileText, 
  MessageCircle, 
  Activity,
  ChevronRight,
  Clock,
  Info
} from "lucide-react";
import { Link } from "wouter";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";
import { MOCK_PROTOCOLS, MOCK_PATIENTS } from "@/lib/mockData";

export default function PatientDashboard() {
  // Assuming logged in as "pat-1" (Alexei Ivanov)
  const patient = MOCK_PATIENTS[0];
  const protocol = MOCK_PROTOCOLS.find(p => p.patientId === patient.id);

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      
      {/* Mobile-first Header */}
      <header className="sticky top-0 z-30 bg-white border-b px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-xl text-primary">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
            <span className="text-lg">+</span>
          </div>
          <span className="hidden sm:inline">Онлайн КЛИНИКА</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium">{patient.fullName}</p>
              <p className="text-xs text-muted-foreground">Пациент</p>
            </div>
            <Avatar className="h-8 w-8">
              <AvatarImage src={patient.avatar} />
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

      <main className="max-w-3xl mx-auto p-4 space-y-6 pb-20">
        
        {/* Welcome Card */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">Моё здоровье</h1>
          <p className="text-muted-foreground">Сегодня, 6 Февраля. У вас 4 задания на день.</p>
        </div>

        {/* Daily Progress */}
        <Card className="border-none shadow-md bg-gradient-to-br from-primary to-emerald-600 text-white">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold">Дневной план</h3>
                <p className="text-emerald-100 text-sm">Выполнено 50% задач</p>
              </div>
              <div className="h-10 w-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center font-bold">
                50%
              </div>
            </div>
            <Progress value={50} className="h-2 bg-black/20" />
          </CardContent>
        </Card>

        {/* Action Grid */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-4 flex flex-col items-center justify-center text-center space-y-2 h-32">
              <div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                <FileText className="h-5 w-5" />
              </div>
              <span className="font-medium text-sm">Мои анализы</span>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-4 flex flex-col items-center justify-center text-center space-y-2 h-32">
              <div className="h-10 w-10 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center">
                <MessageCircle className="h-5 w-5" />
              </div>
              <span className="font-medium text-sm">Чат с врачом</span>
            </CardContent>
          </Card>
        </div>

        {/* Active Protocol */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold flex items-center justify-between">
            Активный протокол
            <Button variant="link" size="sm" className="h-auto p-0 text-primary">Подробнее</Button>
          </h2>
          
          <Card>
            <CardHeader className="pb-3 border-b bg-muted/10">
              <CardTitle className="text-base">{protocol?.title || "Базовый протокол"}</CardTitle>
              <CardDescription>Назначен: {protocol?.createdAt}</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {protocol?.items.slice(0, 3).map((item) => (
                  <div key={item.id} className="flex items-center p-4 gap-3">
                    <div className={`h-8 w-8 shrink-0 rounded-full border flex items-center justify-center ${
                      item.type === 'supplement' ? 'bg-orange-50 border-orange-100 text-orange-600' : 
                      'bg-blue-50 border-blue-100 text-blue-600'
                    }`}>
                      {item.type === 'supplement' ? <Activity className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.dosage} • {item.frequency}</p>
                    </div>
                    <div className="shrink-0">
                      <input type="checkbox" className="h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary" />
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 text-center border-t bg-muted/5">
                <Button variant="ghost" size="sm" className="w-full text-muted-foreground">
                  Показать все назначения <ChevronRight className="ml-1 h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Next Appointment */}
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="h-12 w-12 bg-white rounded-lg border shadow-sm flex flex-col items-center justify-center text-center shrink-0">
              <span className="text-[10px] font-bold text-destructive uppercase">Фев</span>
              <span className="text-lg font-bold leading-none">24</span>
            </div>
            <div>
              <p className="font-semibold text-sm">Консультация с врачом</p>
              <p className="text-xs text-muted-foreground mt-0.5">10:00 • Видеозвонок</p>
            </div>
            <Button size="sm" variant="outline" className="ml-auto">
              Детали
            </Button>
          </CardContent>
        </Card>

      </main>

      {/* Bottom Nav for Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t flex md:hidden items-center justify-around px-4 z-40">
        <Button variant="ghost" className="flex flex-col gap-1 h-auto py-2 px-3 text-primary">
          <Activity className="h-5 w-5" />
          <span className="text-[10px]">План</span>
        </Button>
        <Button variant="ghost" className="flex flex-col gap-1 h-auto py-2 px-3 text-muted-foreground hover:text-foreground">
          <Calendar className="h-5 w-5" />
          <span className="text-[10px]">Календарь</span>
        </Button>
        <Button variant="ghost" className="flex flex-col gap-1 h-auto py-2 px-3 text-muted-foreground hover:text-foreground">
          <MessageCircle className="h-5 w-5" />
          <span className="text-[10px]">Чат</span>
        </Button>
      </nav>
    </div>
  );
}
