import { 
  LayoutDashboard, 
  LogOut, 
  Activity, 
  FileText, 
  MessageCircle, 
  Calendar,
  ChevronRight,
  Clock
} from "lucide-react";
import { Link } from "wouter";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { MOCK_PROTOCOLS, MOCK_CLIENTS } from "@/lib/mockData";

export default function ClientDashboard() {
  const client = MOCK_CLIENTS[0];
  const protocol = MOCK_PROTOCOLS.find(p => p.clientId === client.id);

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
          <div className="flex items-center gap-2">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium">{client.fullName}</p>
              <p className="text-xs text-muted-foreground">Клиент</p>
            </div>
            <Avatar className="h-8 w-8">
              <AvatarImage src={client.avatar} />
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
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">Моё здоровье</h1>
          <p className="text-muted-foreground">Сегодня, 6 Февраля. У вас 4 задания на день.</p>
        </div>

        <Card className="border-none shadow-md bg-gradient-to-br from-primary to-emerald-600 text-white">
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

        <div className="grid grid-cols-2 gap-4">
          <Card className="hover:shadow-md cursor-pointer"><CardContent className="p-4 flex flex-col items-center justify-center h-32 space-y-2"><div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center"><FileText className="h-5 w-5" /></div><span className="font-medium text-sm">Мои анализы</span></CardContent></Card>
          <Card className="hover:shadow-md cursor-pointer"><CardContent className="p-4 flex flex-col items-center justify-center h-32 space-y-2"><div className="h-10 w-10 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center"><MessageCircle className="h-5 w-5" /></div><span className="font-medium text-sm">Чат со специалистом</span></CardContent></Card>
        </div>

        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Активный протокол</h2>
          <Card>
            <CardHeader className="pb-3 border-b bg-muted/10">
              <CardTitle className="text-base">{protocol?.title || "Базовый протокол"}</CardTitle>
            </CardHeader>
            <CardContent className="p-0 divide-y">
              {protocol?.items.slice(0, 3).map((item) => (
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
