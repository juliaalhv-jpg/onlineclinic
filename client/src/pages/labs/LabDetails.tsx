import { useParams, Link } from "wouter";
import { 
  ArrowLeft, 
  Bot, 
  Sparkles, 
  Download, 
  Printer, 
  AlertTriangle,
  ArrowRight,
  Loader2,
  RefreshCw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MainLayout } from "@/components/layout/MainLayout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useQuery } from "@tanstack/react-query";
import type { Client } from "@shared/schema";
import { useState } from "react";
import { apiRequest } from "@/lib/queryClient";
import { cn } from "@/lib/utils";

const MOCK_LAB_DETAILS = [
  {
    indicator: "Ферритин",
    result: "12.83",
    unit: "нг/мл",
    reference: "10–120",
    optimum: "40–80",
    status: "critical_low",
    comment: "Выраженный дефицит запасов железа. Даже при норме в лабе – клинически истощение. Часто даёт слабость, тахикардию, выпадение волос, плохую детокс-способность."
  },
  {
    indicator: "Железо сывороточное",
    result: "11.8",
    unit: "мкмоль/л",
    reference: "9–30.4",
    optimum: "15–25",
    status: "low",
    comment: "Нижняя граница. На фоне низкого ферритина → железо «еле удерживается»."
  },
  {
    indicator: "Общий белок",
    result: "75.25",
    unit: "г/л",
    reference: "64–83",
    optimum: "72–80",
    status: "optimal",
    comment: "Хороший уровень, ресурс сохранён."
  },
  {
    indicator: "Альбумин",
    result: "47.4",
    unit: "г/л",
    reference: "35–52",
    optimum: "45–50",
    status: "optimal",
    comment: "Отличный показатель → печень синтезирует, питание в норме."
  },
  {
    indicator: "АЛТ",
    result: "14",
    unit: "Ед/л",
    reference: "7–35",
    optimum: "15–25",
    status: "low_normal",
    comment: "Низко-нормальный. Не токсичен, но может отражать дефицит белка или B6."
  },
  {
    indicator: "АСТ",
    result: "22",
    unit: "Ед/л",
    reference: "13–35",
    optimum: "18–25",
    status: "optimal",
    comment: "Норма."
  },
  {
    indicator: "ГГТ",
    result: "16",
    unit: "Ед/л",
    reference: "<32",
    optimum: "<20",
    status: "optimal",
    comment: "Отличный показатель. Признак: нет текущей токсической перегрузки печени."
  },
  {
    indicator: "ЩФ",
    result: "44",
    unit: "Ед/л",
    reference: "42–98",
    optimum: "60–90",
    status: "low_alert",
    comment: "Нижняя граница → возможен дефицит цинка, магния."
  }
];

function renderBoldMarkdown(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="font-semibold text-indigo-900">{part}</strong> : part
  );
}

export default function LabDetails() {
  const { id } = useParams();
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  const { data: clients = [], isLoading } = useQuery<Client[]>({
    queryKey: ["/api/clients"],
  });

  const client = clients[0];

  const handleAiAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisError(null);
    setAiAnalysis(null);
    try {
      const res = await apiRequest("POST", `/api/labs/${id}/ai-analysis`, {
        labData: MOCK_LAB_DETAILS,
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Ошибка AI анализа");
      }
      const data = await res.json();
      setAiAnalysis(data.analysis);
    } catch (err: any) {
      setAnalysisError(err.message || "Произошла ошибка");
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (isLoading || !client) {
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
      <div className="space-y-6 animate-in fade-in duration-500 pb-20">
        
        <div className="flex flex-col gap-4">
          <Link href="/labs">
            <span className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1 w-fit cursor-pointer">
              <ArrowLeft className="h-4 w-4" /> Назад к списку анализов
            </span>
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div className="flex items-center gap-4">
               <Avatar className="h-16 w-16 border-2 border-white shadow-sm">
                 <AvatarImage src={client.avatar || undefined} />
                 <AvatarFallback className="text-lg font-bold">{client.fullName[0]}</AvatarFallback>
               </Avatar>
               <div>
                 <h1 className="text-2xl font-bold text-slate-900">{client.fullName}</h1>
                 <div className="flex items-center gap-2 text-muted-foreground text-sm mt-1">
                   <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                     Биохимия крови
                   </Badge>
                   <span>•</span>
                   <span>Загружено: 15.02.2024</span>
                 </div>
               </div>
             </div>

             <div className="flex gap-2">
               <Button
                 className={cn(
                   "shadow-md transition-all",
                   isAnalyzing
                     ? "bg-indigo-400 cursor-not-allowed"
                     : "bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg"
                 )}
                 onClick={handleAiAnalysis}
                 disabled={isAnalyzing}
               >
                 {isAnalyzing ? (
                   <>
                     <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                     Анализирую...
                   </>
                 ) : (
                   <>
                     <Sparkles className="mr-2 h-4 w-4" />
                     AI Расшифровка
                   </>
                 )}
               </Button>
               <Button variant="outline">
                 <Printer className="mr-2 h-4 w-4" /> Печать
               </Button>
               <Button variant="outline">
                 <Download className="mr-2 h-4 w-4" /> Скачать PDF
               </Button>
             </div>
          </div>
        </div>

        {(aiAnalysis || isAnalyzing || analysisError) && (
          <Card className={cn(
            "border transition-all",
            analysisError ? "bg-red-50 border-red-200" : "bg-indigo-50/50 border-indigo-100"
          )}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bot className={cn("h-5 w-5", analysisError ? "text-red-600" : "text-indigo-600")} />
                  <CardTitle className={cn("text-base", analysisError ? "text-red-900" : "text-indigo-900")}>
                    AI Ассистент
                  </CardTitle>
                  {isAnalyzing && (
                    <span className="flex items-center gap-1 text-xs text-indigo-500 ml-2">
                      <Loader2 className="h-3 w-3 animate-spin" /> Генерирую интерпретацию...
                    </span>
                  )}
                </div>
                {aiAnalysis && !isAnalyzing && (
                  <Button variant="ghost" size="sm" onClick={handleAiAnalysis} className="h-7 text-xs text-indigo-600 hover:text-indigo-800">
                    <RefreshCw className="h-3 w-3 mr-1" /> Обновить
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {isAnalyzing && !aiAnalysis && (
                <div className="flex items-center gap-3 text-indigo-600">
                  <div className="flex gap-1">
                    {[0, 1, 2].map(i => (
                      <div
                        key={i}
                        className="h-2 w-2 rounded-full bg-indigo-400 animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                  <span className="text-sm">Анализирую данные пациента...</span>
                </div>
              )}
              {analysisError && (
                <p className="text-sm text-red-700">{analysisError}</p>
              )}
              {aiAnalysis && (
                <p className="text-sm text-indigo-800 leading-relaxed">
                  {renderBoldMarkdown(aiAnalysis)}
                </p>
              )}
            </CardContent>
          </Card>
        )}

        {!aiAnalysis && !isAnalyzing && !analysisError && (
          <Card className="bg-indigo-50/30 border-indigo-100 border-dashed">
            <CardContent className="flex items-center gap-4 py-4">
              <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                <Bot className="h-5 w-5 text-indigo-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-indigo-800">AI Расшифровка доступна</p>
                <p className="text-xs text-indigo-500 mt-0.5">
                  Нажмите «AI Расшифровка» чтобы получить клиническую интерпретацию показателей
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="border-indigo-200 text-indigo-700 hover:bg-indigo-50"
                onClick={handleAiAnalysis}
              >
                <Sparkles className="h-3.5 w-3.5 mr-1.5" />
                Запустить
              </Button>
            </CardContent>
          </Card>
        )}

        <Card className="shadow-sm border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-semibold tracking-wider">
                <tr>
                  <th className="px-6 py-4 w-[200px]">Показатель</th>
                  <th className="px-6 py-4 w-[100px]">Результат</th>
                  <th className="px-6 py-4 w-[80px]">Ед.</th>
                  <th className="px-6 py-4 w-[150px]">Референс лаборатории</th>
                  <th className="px-6 py-4 w-[150px]">Оптимум (функционально)</th>
                  <th className="px-6 py-4 min-w-[300px]">Комментарий</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MOCK_LAB_DETAILS.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900">
                      {row.indicator}
                    </td>
                    <td className={cn("px-6 py-4 font-bold", {
                      "text-red-600": row.status === "critical_low",
                      "text-amber-600": row.status === "low" || row.status === "low_alert" || row.status === "low_normal",
                      "text-emerald-600": row.status === "optimal",
                    })}>
                      {row.result}
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      {row.unit}
                    </td>
                    <td className="px-6 py-4 text-slate-500 font-mono text-xs">
                      {row.reference}
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn("inline-flex items-center px-2 py-1 rounded font-mono text-xs font-medium", {
                        "bg-emerald-50 text-emerald-700": row.status === "optimal",
                        "bg-amber-50 text-amber-700": row.status === "low" || row.status === "low_alert" || row.status === "low_normal",
                        "bg-red-50 text-red-700": row.status === "critical_low",
                      })}>
                        {row.optimum}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {row.status === "critical_low" && (
                        <div className="flex items-start gap-2 text-amber-700 bg-amber-50 p-2 rounded-lg border border-amber-100">
                          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                          <span className="text-xs leading-snug">{row.comment}</span>
                        </div>
                      )}
                      {row.status === "low_alert" && (
                         <div className="flex items-start gap-2 text-slate-700">
                           <ArrowRight className="h-4 w-4 shrink-0 mt-0.5 text-amber-500 rotate-45" />
                           <span className="text-xs leading-snug">{row.comment}</span>
                         </div>
                      )}
                      {(row.status === "optimal" || row.status === "low_normal" || row.status === "low") && (
                        <span className="text-slate-600 text-xs leading-snug">{row.comment}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
