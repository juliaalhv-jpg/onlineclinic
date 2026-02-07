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
  ChevronUp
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

export default function SpecialistDiaryReview() {
  const { toast } = useToast();
  const [entries, setEntries] = useState<DiaryEntry[]>(MOCK_DIARY_ENTRIES);
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedEntry, setExpandedEntry] = useState<string | null>(null);
  const [analysisText, setAnalysisText] = useState<string>("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [location] = useLocation();

  // Parse search params manually since wouter doesn't have useSearch hook in this version
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const searchParam = params.get("search");
    if (searchParam) {
      setSearchTerm(searchParam);
      
      // If we have a search param, verify if we have matching entries and auto-expand the first one
      const matching = entries.filter(entry => 
        entry.clientName.toLowerCase().includes(searchParam.toLowerCase())
      );
      
      if (matching.length > 0) {
        // Auto-expand the first match (usually the most recent one if sorted)
        const entryToExpand = matching[0];
        setExpandedEntry(entryToExpand.id);
        setAnalysisText(entryToExpand.specialistAnalysis || "");
      }
    }
  }, [location, entries]);

  const filteredEntries = entries.filter(entry => 
    entry.clientName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleExpand = (id: string) => {
    if (expandedEntry === id) {
      setExpandedEntry(null);
    } else {
      setExpandedEntry(id);
      const entry = entries.find(e => e.id === id);
      setAnalysisText(entry?.specialistAnalysis || "");
    }
  };

  const handleAiAnalyze = () => {
    setIsAiLoading(true);
    // Mock AI delay
    setTimeout(() => {
      const mockAnalysis = `
**Анализ рациона (ИИ Ассистент):**

1. **Калорийность:** Примерно 1900-2100 ккал. Соответствует норме для поддержания веса при умеренной активности.
2. **БЖУ:** 
   - Белки: Хороший уровень (рыба, курица), около 25%.
   - Жиры: Умеренно (орехи, масло в салате), около 35%.
   - Углеводы: Преобладают сложные (овсянка, овощи), около 40%.
3. **Нутритивная ценность:**
   - Высокое содержание клетчатки (овощи, фрукты).
   - Хороший источник Омега-3 (рыба).
   - Витамины группы B в норме.
4. **Рекомендации:**
   - Увеличить потребление воды (сейчас 1.5л).
   - Добавить ферментированные продукты для улучшения пищеварения.
      `.trim();
      
      setAnalysisText(prev => prev ? prev + "\n\n" + mockAnalysis : mockAnalysis);
      setIsAiLoading(false);
      toast({
        title: "Анализ готов",
        description: "ИИ ассистент проанализировал рацион.",
      });
    }, 1500);
  };

  const handleSaveAnalysis = (id: string) => {
    setEntries(prev => prev.map(entry => 
      entry.id === id ? { ...entry, specialistAnalysis: analysisText } : entry
    ));
    toast({
      title: "Анализ отправлен",
      description: "Ваш комментарий сохранен и доступен клиенту.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Дневники питания</h1>
          <p className="text-muted-foreground">Просмотр и анализ отчетов клиентов о питании.</p>
        </div>
      </div>

      <div className="flex items-center gap-2 max-w-md bg-white rounded-md border px-3 h-10">
        <Search className="h-4 w-4 text-muted-foreground" />
        <Input 
          placeholder="Поиск по имени клиента..." 
          className="border-none shadow-none focus-visible:ring-0 h-9"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid gap-4">
        {filteredEntries.length === 0 ? (
          <div className="text-center py-12 text-slate-400 bg-white rounded-xl border border-dashed">
            <Utensils className="h-12 w-12 mx-auto mb-3 opacity-20" />
            <p>Дневников питания не найдено.</p>
          </div>
        ) : (
          filteredEntries.map((entry) => (
            <Card key={entry.id} className={`overflow-hidden transition-all duration-200 ${expandedEntry === entry.id ? 'ring-2 ring-primary/20 shadow-lg' : 'hover:shadow-md'}`}>
              <CardHeader className="bg-slate-50/50 border-b py-4 cursor-pointer" onClick={() => toggleExpand(entry.id)}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-10 w-10 border">
                      <AvatarImage src={`https://i.pravatar.cc/150?u=${entry.clientId}`} />
                      <AvatarFallback>{entry.clientName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-base font-bold text-slate-900">{entry.clientName}</CardTitle>
                      <div className="flex items-center gap-2 text-sm text-slate-500 mt-0.5">
                        <CalendarIcon className="h-3.5 w-3.5" />
                        <span>{new Date(entry.date).toLocaleDateString('ru-RU', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {entry.specialistAnalysis ? (
                      <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-200 flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" /> Проверено
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="bg-orange-50 text-orange-600 border-orange-200">
                        Ожидает проверки
                      </Badge>
                    )}
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      {expandedEntry === entry.id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              {expandedEntry === entry.id && (
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x">
                    {/* Left Side: Client Data */}
                    <div className="p-6 space-y-6">
                      <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                        <Utensils className="h-4 w-4 text-slate-500" />
                        Рацион
                      </h3>
                      
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <div className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-1">
                            <Sun className="h-3 w-3 text-orange-500" /> Завтрак
                          </div>
                          <p className="text-sm bg-slate-50 p-2 rounded-md border">{entry.breakfast || "—"}</p>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-1">
                            <Sun className="h-3 w-3 text-yellow-500" /> Обед
                          </div>
                          <p className="text-sm bg-slate-50 p-2 rounded-md border">{entry.lunch || "—"}</p>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-1">
                            <Moon className="h-3 w-3 text-indigo-500" /> Ужин
                          </div>
                          <p className="text-sm bg-slate-50 p-2 rounded-md border">{entry.dinner || "—"}</p>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-1">
                            <Cookie className="h-3 w-3 text-amber-600" /> Перекусы
                          </div>
                          <p className="text-sm bg-slate-50 p-2 rounded-md border">{entry.snacks || "—"}</p>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-1">
                            <Coffee className="h-3 w-3 text-blue-500" /> Напитки
                          </div>
                          <p className="text-sm bg-slate-50 p-2 rounded-md border">{entry.drinks || "—"}</p>
                        </div>
                        {entry.comments && (
                          <div className="space-y-1">
                            <div className="text-xs font-semibold text-muted-foreground uppercase">Комментарии клиента</div>
                            <p className="text-sm italic text-slate-600 bg-slate-50 p-2 rounded-md border">{entry.comments}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right Side: Analysis */}
                    <div className="p-6 bg-slate-50/30 space-y-6 flex flex-col">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                          <MessageCircle className="h-4 w-4 text-slate-500" />
                          Анализ и рекомендации
                        </h3>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-purple-600 border-purple-200 hover:bg-purple-50"
                          onClick={handleAiAnalyze}
                          disabled={isAiLoading}
                        >
                          <Brain className="mr-2 h-3.5 w-3.5" />
                          {isAiLoading ? "Анализирую..." : "AI Ассистент"}
                        </Button>
                      </div>

                      <div className="flex-1">
                         <Textarea 
                           placeholder="Напишите ваш комментарий и рекомендации для клиента..."
                           className="min-h-[300px] bg-white resize-none"
                           value={analysisText}
                           onChange={(e) => setAnalysisText(e.target.value)}
                         />
                      </div>

                      <div className="pt-2">
                        <Button className="w-full bg-[#0E8C8C] hover:bg-[#0C7A7A]" onClick={() => handleSaveAnalysis(entry.id)}>
                          Отправить клиенту
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          ))
        )}
      </div>
    </div>
  );
}