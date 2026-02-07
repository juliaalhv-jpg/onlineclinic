import { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  ChevronLeft, 
  Send, 
  Plus, 
  Calendar as CalendarIcon, 
  Utensils, 
  Coffee, 
  Moon, 
  Sun,
  Cookie,
  MessageSquare
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";
import { MOCK_DIARY_ENTRIES, DiaryEntry } from "@/lib/mockData";

// We use the shared MOCK_DIARY_ENTRIES as initial state to simulate connection
const INITIAL_ENTRIES = MOCK_DIARY_ENTRIES;

export default function FoodDiaryPage() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const [entries, setEntries] = useState<DiaryEntry[]>(INITIAL_ENTRIES);
  const [isCreating, setIsCreating] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    breakfast: "",
    lunch: "",
    dinner: "",
    drinks: "",
    snacks: "",
    comments: ""
  });

  const handleSubmit = () => {
    // Validate
    if (!formData.date) {
      toast({
        title: "Ошибка",
        description: "Пожалуйста, выберите дату",
        variant: "destructive"
      });
      return;
    }

    const newEntry: DiaryEntry = {
      id: Math.random().toString(36).substr(2, 9),
      clientId: "current", // Mock
      clientName: "Текущий Клиент",
      ...formData,
      createdAt: new Date()
    };

    setEntries([newEntry, ...entries]);
    setIsCreating(false);
    setFormData({
      date: new Date().toISOString().split('T')[0],
      breakfast: "",
      lunch: "",
      dinner: "",
      drinks: "",
      snacks: "",
      comments: ""
    });

    toast({
      title: "Дневник отправлен",
      description: "Ваш дневник питания успешно сохранен и отправлен специалисту.",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b px-4 h-16 flex items-center justify-between">
        <Button variant="ghost" size="sm" onClick={() => setLocation("/dashboard/client")}>
          <ChevronLeft className="mr-1 h-5 w-5" />
          Назад
        </Button>
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center">
            <Utensils className="h-4 w-4" />
          </div>
          <span className="font-semibold text-slate-900">Дневник питания</span>
        </div>
        <div className="w-20"></div> {/* Spacer for centering */}
      </div>

      <main className="flex-1 max-w-3xl w-full mx-auto p-4 md:p-8 space-y-6">
        
        {!isCreating ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">История записей</h1>
                <p className="text-slate-500">Ваши отчеты по питанию для специалиста</p>
              </div>
              <Button onClick={() => setIsCreating(true)} className="bg-[#0E8C8C] hover:bg-[#0C7A7A]">
                <Plus className="mr-2 h-4 w-4" />
                Заполнить новый
              </Button>
            </div>

            <div className="grid gap-6">
              {entries.length === 0 ? (
                <div className="text-center py-12 text-slate-400 bg-white rounded-xl border border-dashed">
                  <Utensils className="h-12 w-12 mx-auto mb-3 opacity-20" />
                  <p>У вас пока нет записей в дневнике питания.</p>
                </div>
              ) : (
                entries.map((entry) => (
                  <div key={entry.id} className="space-y-4">
                    <Card className="overflow-hidden hover:shadow-md transition-shadow">
                      <CardHeader className="bg-slate-50/50 border-b py-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <CalendarIcon className="h-4 w-4 text-slate-500" />
                            <span className="font-medium">{new Date(entry.date).toLocaleDateString('ru-RU', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                          </div>
                          <span className="text-xs text-slate-400">Отправлено</span>
                        </div>
                      </CardHeader>
                      <CardContent className="p-4 grid gap-4 sm:grid-cols-2">
                        <div className="space-y-1">
                          <div className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-1">
                            <Sun className="h-3 w-3" /> Завтрак
                          </div>
                          <p className="text-sm">{entry.breakfast || "—"}</p>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-1">
                            <Sun className="h-3 w-3" /> Обед
                          </div>
                          <p className="text-sm">{entry.lunch || "—"}</p>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-1">
                            <Moon className="h-3 w-3" /> Ужин
                          </div>
                          <p className="text-sm">{entry.dinner || "—"}</p>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-1">
                            <Cookie className="h-3 w-3" /> Перекусы
                          </div>
                          <p className="text-sm">{entry.snacks || "—"}</p>
                        </div>
                        {(entry.drinks || entry.comments) && (
                          <div className="col-span-full border-t pt-3 mt-1 grid sm:grid-cols-2 gap-4">
                             {entry.drinks && (
                               <div className="space-y-1">
                                 <div className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-1">
                                   <Coffee className="h-3 w-3" /> Напитки
                                 </div>
                                 <p className="text-sm">{entry.drinks}</p>
                               </div>
                             )}
                             {entry.comments && (
                               <div className="space-y-1">
                                 <div className="text-xs font-semibold text-muted-foreground uppercase">Комментарии</div>
                                 <p className="text-sm italic text-slate-600">{entry.comments}</p>
                               </div>
                             )}
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    {/* Specialist Analysis Section */}
                    {entry.specialistAnalysis && (
                      <div className="ml-4 md:ml-8 relative">
                         <div className="absolute top-0 left-[-24px] md:left-[-32px] h-full w-0.5 bg-slate-200" />
                         <div className="absolute top-6 left-[-27px] md:left-[-35px] h-2 w-2 rounded-full bg-slate-300 ring-4 ring-slate-50" />
                         
                         <Card className="bg-emerald-50/50 border-emerald-100">
                           <CardHeader className="py-3 px-4 border-b border-emerald-100/50">
                             <div className="flex items-center gap-2">
                               <div className="h-6 w-6 rounded-full bg-[#0E8C8C] flex items-center justify-center">
                                 <MessageSquare className="h-3 w-3 text-white" />
                               </div>
                               <span className="font-semibold text-sm text-[#0E8C8C]">Комментарий специалиста</span>
                             </div>
                           </CardHeader>
                           <CardContent className="p-4 text-sm text-slate-700 whitespace-pre-line">
                             {entry.specialistAnalysis}
                           </CardContent>
                         </Card>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-slate-900">Новая запись</h1>
              <Button variant="ghost" onClick={() => setIsCreating(false)}>Отмена</Button>
            </div>

            <Card>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="date">Дата / День недели</Label>
                  <Input 
                    id="date" 
                    type="date" 
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="breakfast" className="flex items-center gap-2">
                      <Sun className="h-4 w-4 text-orange-500" /> ЗАВТРАК
                    </Label>
                    <Textarea 
                      id="breakfast" 
                      placeholder="Что вы ели на завтрак?"
                      value={formData.breakfast}
                      onChange={(e) => setFormData({...formData, breakfast: e.target.value})}
                      className="min-h-[80px]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lunch" className="flex items-center gap-2">
                      <Sun className="h-4 w-4 text-yellow-500" /> ОБЕД
                    </Label>
                    <Textarea 
                      id="lunch" 
                      placeholder="Что вы ели на обед?"
                      value={formData.lunch}
                      onChange={(e) => setFormData({...formData, lunch: e.target.value})}
                      className="min-h-[80px]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dinner" className="flex items-center gap-2">
                      <Moon className="h-4 w-4 text-indigo-500" /> УЖИН
                    </Label>
                    <Textarea 
                      id="dinner" 
                      placeholder="Что вы ели на ужин?"
                      value={formData.dinner}
                      onChange={(e) => setFormData({...formData, dinner: e.target.value})}
                      className="min-h-[80px]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="drinks" className="flex items-center gap-2">
                      <Coffee className="h-4 w-4 text-blue-500" /> НАПИТКИ
                    </Label>
                    <Input 
                      id="drinks" 
                      placeholder="Вода, чай, кофе..."
                      value={formData.drinks}
                      onChange={(e) => setFormData({...formData, drinks: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="snacks" className="flex items-center gap-2">
                      <Cookie className="h-4 w-4 text-amber-600" /> ПЕРЕКУСЫ
                    </Label>
                    <Input 
                      id="snacks" 
                      placeholder="Были ли перекусы?"
                      value={formData.snacks}
                      onChange={(e) => setFormData({...formData, snacks: e.target.value})}
                    />
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <Label htmlFor="comments">КОММЕНТАРИИ</Label>
                    <Textarea 
                      id="comments" 
                      placeholder="Самочувствие, симптомы, уровень энергии..."
                      value={formData.comments}
                      onChange={(e) => setFormData({...formData, comments: e.target.value})}
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <Button className="w-full bg-[#0E8C8C] hover:bg-[#0C7A7A] h-12 text-lg" onClick={handleSubmit}>
                    Отправить <Send className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}