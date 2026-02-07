import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { 
  Search, 
  Filter, 
  Calendar as CalendarIcon, 
  Utensils, 
  Sun, 
  Moon, 
  Coffee, 
  Cookie, 
  MessageCircle,
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  ChevronRight,
  Scale,
  Image as ImageIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { MOCK_DIARY_ENTRIES, DiaryEntry } from "@/lib/mockData";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

export default function SpecialistDiaryReview() {
  const { toast } = useToast();
  const [entries, setEntries] = useState<DiaryEntry[]>(MOCK_DIARY_ENTRIES);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedEntry, setSelectedEntry] = useState<DiaryEntry | null>(null);
  const [analysisText, setAnalysisText] = useState<string>("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [location] = useLocation();
  const [date, setDate] = useState<Date | undefined>(new Date(2024, 1, 5)); // Default to mock date

  // Parse search params manually since wouter doesn't have useSearch hook in this version
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const searchParam = params.get("search");
    if (searchParam) {
      setSearchTerm(searchParam);
      
      const matching = entries.filter(entry => 
        entry.clientName.toLowerCase().includes(searchParam.toLowerCase())
      );
      
      if (matching.length > 0) {
        setSelectedEntry(matching[0]);
        setAnalysisText(matching[0].specialistAnalysis || "");
        setDate(new Date(matching[0].date));
      }
    } else if (entries.length > 0 && !selectedEntry) {
       // Default select first
       setSelectedEntry(entries[0]);
       setAnalysisText(entries[0].specialistAnalysis || "");
       setDate(new Date(entries[0].date));
    }
  }, [location, entries]);

  // Update selected entry when date changes
  useEffect(() => {
    if (!date) return;
    
    // Find entry for selected date and filtered client
    // For demo purposes, we just find any entry on that date matching search if exists
    // Ideally we filter by client ID first.
    // Let's assume we are viewing a specific client if filtered, or just browsing all.
    
    // Simplification for prototype: If searchTerm is set, we look for that client's entry on that date.
    // If not, we just look for ANY entry on that date.
    
    const formattedDate = date.toISOString().split('T')[0];
    
    let entry = entries.find(e => {
        const matchesDate = e.date === formattedDate;
        const matchesClient = searchTerm ? e.clientName.toLowerCase().includes(searchTerm.toLowerCase()) : true;
        return matchesDate && matchesClient;
    });

    if (entry) {
        setSelectedEntry(entry);
        setAnalysisText(entry.specialistAnalysis || "");
    } else {
        // If no entry exists for this date, we might want to clear or show empty state
        // For the prototype to feel "alive", we can keep the previous one or clear.
        // Let's clear to show "No entry".
        setSelectedEntry(null);
        setAnalysisText("");
    }

  }, [date, searchTerm, entries]);


  const handleAiAnalyze = () => {
    setIsAiLoading(true);
    // Mock AI delay
    setTimeout(() => {
      const mockAnalysis = `
Хороший баланс белков и овощей. Стоит добавить немного больше сложных углеводов в обед.

Рекомендации:
1. Увеличить количество воды
2. Добавить зелень к ужину
      `.trim();
      
      setAnalysisText(prev => prev ? prev + "\n\n" + mockAnalysis : mockAnalysis);
      setIsAiLoading(false);
      toast({
        title: "Анализ готов",
        description: "ИИ ассистент проанализировал рацион.",
      });
    }, 1000);
  };

  const handleSaveAnalysis = () => {
    if (!selectedEntry) return;
    
    setEntries(prev => prev.map(entry => 
      entry.id === selectedEntry.id ? { ...entry, specialistAnalysis: analysisText } : entry
    ));
    toast({
      title: "Анализ отправлен",
      description: "Ваш комментарий сохранен и доступен клиенту.",
    });
  };

  const getMealPhoto = (entry: DiaryEntry, type: string) => {
    return entry.mealPhotos?.find(p => p.mealType === type)?.url;
  };

  const getMealWeight = (entry: DiaryEntry, type: string) => {
    return entry.portionWeights?.find(p => p.mealType === type)?.weight;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Дневники питания</h1>
          <p className="text-muted-foreground">Просмотр и анализ отчетов клиентов о питании.</p>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-lg border shadow-sm">
         <div className="flex-1 max-w-xs relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Поиск клиента..." 
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
         </div>
         <Separator orientation="vertical" className="h-8" />
         <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-700">Дата:</span>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={`w-[240px] justify-start text-left font-normal ${!date && "text-muted-foreground"}`}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "d MMMM yyyy", { locale: ru }) : <span>Выберите дату</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
         </div>
      </div>

      {!selectedEntry ? (
         <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-xl border border-dashed">
            <div className="h-16 w-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
               <Utensils className="h-8 w-8 text-slate-300" />
            </div>
            <h3 className="text-lg font-medium text-slate-900">Нет записей</h3>
            <p className="text-slate-500 max-w-sm mt-2">
               На выбранную дату ({date ? format(date, "d MMMM yyyy", { locale: ru }) : "..."}) записей не найдено. Выберите другую дату или клиента.
            </p>
         </div>
      ) : (
        <Card className="overflow-hidden border shadow-sm">
          <CardHeader className="bg-slate-50/50 border-b py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                  <AvatarImage src={`https://i.pravatar.cc/150?u=${selectedEntry.clientId}`} />
                  <AvatarFallback>{selectedEntry.clientName.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-lg font-bold text-slate-900">{selectedEntry.clientName}</CardTitle>
                  <div className="flex items-center gap-2 text-sm text-slate-500 mt-0.5">
                    <CalendarIcon className="h-3.5 w-3.5" />
                    <span className="capitalize">{format(new Date(selectedEntry.date), "EEEE, d MMMM yyyy 'г.'", { locale: ru })}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {selectedEntry.specialistAnalysis ? (
                  <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-200 px-3 py-1 text-xs font-medium flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Проверено
                  </Badge>
                ) : (
                  <Badge variant="outline" className="bg-orange-50 text-orange-600 border-orange-200 px-3 py-1 text-xs font-medium">
                    Ожидает проверки
                  </Badge>
                )}
                <Button variant="ghost" size="icon">
                   <ChevronUp className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="p-0">
            <div className="grid md:grid-cols-2 min-h-[500px]">
              {/* LEFT COLUMN: RATION */}
              <div className="p-6 md:p-8 space-y-8 border-r">
                <h3 className="font-semibold text-lg text-slate-900 flex items-center gap-2">
                  <Utensils className="h-5 w-5 text-slate-400" />
                  Рацион
                </h3>
                
                <div className="space-y-6">
                  {/* Breakfast */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                        <Sun className="h-4 w-4 text-orange-400" /> Завтрак
                      </div>
                      <div className="flex items-center gap-2">
                        {getMealWeight(selectedEntry, 'breakfast') && (
                          <Badge variant="secondary" className="text-[10px] h-5 gap-1">
                            <Scale className="h-3 w-3" /> {getMealWeight(selectedEntry, 'breakfast')}
                          </Badge>
                        )}
                        {getMealPhoto(selectedEntry, 'breakfast') && (
                          <Dialog>
                            <DialogTrigger>
                              <Badge variant="secondary" className="text-[10px] h-5 gap-1 cursor-pointer hover:bg-slate-200">
                                <ImageIcon className="h-3 w-3" /> Фото
                              </Badge>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl p-0 overflow-hidden">
                              <img src={getMealPhoto(selectedEntry, 'breakfast')} alt="Завтрак" className="w-full h-auto" />
                            </DialogContent>
                          </Dialog>
                        )}
                      </div>
                    </div>
                    <div className="bg-slate-50 border rounded-md p-3 text-sm text-slate-700 min-h-[44px] flex items-center">
                      {selectedEntry.breakfast || "—"}
                    </div>
                  </div>

                  {/* Lunch */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                        <Sun className="h-4 w-4 text-yellow-500" /> Обед
                      </div>
                      <div className="flex items-center gap-2">
                        {getMealWeight(selectedEntry, 'lunch') && (
                          <Badge variant="secondary" className="text-[10px] h-5 gap-1">
                            <Scale className="h-3 w-3" /> {getMealWeight(selectedEntry, 'lunch')}
                          </Badge>
                        )}
                        {getMealPhoto(selectedEntry, 'lunch') && (
                          <Dialog>
                            <DialogTrigger>
                              <Badge variant="secondary" className="text-[10px] h-5 gap-1 cursor-pointer hover:bg-slate-200">
                                <ImageIcon className="h-3 w-3" /> Фото
                              </Badge>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl p-0 overflow-hidden">
                              <img src={getMealPhoto(selectedEntry, 'lunch')} alt="Обед" className="w-full h-auto" />
                            </DialogContent>
                          </Dialog>
                        )}
                      </div>
                    </div>
                    <div className="bg-slate-50 border rounded-md p-3 text-sm text-slate-700 min-h-[44px] flex items-center">
                      {selectedEntry.lunch || "—"}
                    </div>
                  </div>

                  {/* Dinner */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                        <Moon className="h-4 w-4 text-indigo-500" /> Ужин
                      </div>
                      <div className="flex items-center gap-2">
                        {getMealWeight(selectedEntry, 'dinner') && (
                          <Badge variant="secondary" className="text-[10px] h-5 gap-1">
                            <Scale className="h-3 w-3" /> {getMealWeight(selectedEntry, 'dinner')}
                          </Badge>
                        )}
                        {getMealPhoto(selectedEntry, 'dinner') && (
                          <Dialog>
                            <DialogTrigger>
                              <Badge variant="secondary" className="text-[10px] h-5 gap-1 cursor-pointer hover:bg-slate-200">
                                <ImageIcon className="h-3 w-3" /> Фото
                              </Badge>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl p-0 overflow-hidden">
                              <img src={getMealPhoto(selectedEntry, 'dinner')} alt="Ужин" className="w-full h-auto" />
                            </DialogContent>
                          </Dialog>
                        )}
                      </div>
                    </div>
                    <div className="bg-slate-50 border rounded-md p-3 text-sm text-slate-700 min-h-[44px] flex items-center">
                      {selectedEntry.dinner || "—"}
                    </div>
                  </div>

                  {/* Snacks */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                        <Cookie className="h-4 w-4 text-amber-600" /> Перекусы
                      </div>
                      <div className="flex items-center gap-2">
                        {getMealWeight(selectedEntry, 'snacks') && (
                          <Badge variant="secondary" className="text-[10px] h-5 gap-1">
                            <Scale className="h-3 w-3" /> {getMealWeight(selectedEntry, 'snacks')}
                          </Badge>
                        )}
                        {getMealPhoto(selectedEntry, 'snacks') && (
                          <Dialog>
                            <DialogTrigger>
                              <Badge variant="secondary" className="text-[10px] h-5 gap-1 cursor-pointer hover:bg-slate-200">
                                <ImageIcon className="h-3 w-3" /> Фото
                              </Badge>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl p-0 overflow-hidden">
                              <img src={getMealPhoto(selectedEntry, 'snacks')} alt="Перекусы" className="w-full h-auto" />
                            </DialogContent>
                          </Dialog>
                        )}
                      </div>
                    </div>
                    <div className="bg-slate-50 border rounded-md p-3 text-sm text-slate-700 min-h-[44px] flex items-center">
                      {selectedEntry.snacks || "—"}
                    </div>
                  </div>

                  {/* Drinks */}
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                      <Coffee className="h-4 w-4 text-blue-400" /> Напитки
                    </div>
                    <div className="bg-slate-50 border rounded-md p-3 text-sm text-slate-700 min-h-[44px] flex items-center">
                      {selectedEntry.drinks || "—"}
                    </div>
                  </div>
                  
                  {selectedEntry.comments && (
                    <div className="pt-4 border-t">
                       <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Комментарий клиента</div>
                       <p className="text-sm italic text-slate-600">{selectedEntry.comments}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* RIGHT COLUMN: ANALYSIS */}
              <div className="p-6 md:p-8 bg-slate-50/30 flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-lg text-slate-900 flex items-center gap-2">
                    <MessageCircle className="h-5 w-5 text-slate-400" />
                    Анализ и рекомендации
                  </h3>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="text-purple-700 bg-purple-50 border-purple-200 hover:bg-purple-100 h-8"
                    onClick={handleAiAnalyze}
                    disabled={isAiLoading}
                  >
                    <Brain className="mr-2 h-3.5 w-3.5" />
                    {isAiLoading ? "Анализирую..." : "AI Ассистент"}
                  </Button>
                </div>

                <div className="flex-1 mb-4">
                   <Textarea 
                     placeholder="Напишите здесь ваш анализ рациона и рекомендации..."
                     className="w-full h-full min-h-[400px] p-4 text-base leading-relaxed bg-white border-slate-200 resize-none focus-visible:ring-1 focus-visible:ring-primary/30"
                     value={analysisText}
                     onChange={(e) => setAnalysisText(e.target.value)}
                   />
                </div>

                <div className="flex-end pt-2">
                  <Button onClick={handleSaveAnalysis} className="px-8 bg-[#0E8C8C] hover:bg-[#0C7A7A]">
                    Отправить клиенту
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
