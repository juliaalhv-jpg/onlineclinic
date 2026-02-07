import { useParams, Link } from "wouter";
import { 
  ArrowLeft, 
  Bot, 
  Sparkles, 
  Download, 
  Printer, 
  AlertTriangle,
  Info,
  ArrowRight,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MainLayout } from "@/components/layout/MainLayout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { useQuery } from "@tanstack/react-query";
import type { Client } from "@shared/schema";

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

export default function LabDetails() {
  const { id } = useParams();

  const { data: clients = [], isLoading } = useQuery<Client[]>({
    queryKey: ["/api/clients"],
  });

  const client = clients[0];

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
            <a className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1 w-fit">
              <ArrowLeft className="h-4 w-4" /> Назад к списку анализов
            </a>
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div className="flex items-center gap-4">
               <Avatar className="h-16 w-16 border-2 border-white shadow-sm">
                 <AvatarImage src={client.avatar || undefined} />
                 <AvatarFallback>{client.fullName[0]}</AvatarFallback>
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
               <Button className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:shadow-lg transition-all">
                 <Sparkles className="mr-2 h-4 w-4" />
                 AI Расшифровка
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

        <Card className="bg-indigo-50/50 border-indigo-100">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-indigo-600" />
              <CardTitle className="text-base text-indigo-900">AI Ассистент</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-indigo-800 leading-relaxed">
              На основе загруженных данных обнаружен <strong>выраженный железодефицит</strong> (Ферритин 12.83 нг/мл). 
              Также наблюдается низкая активность щелочной фосфатазы (44 Ед/л), что может указывать на дефицит цинка и магния. 
              Печеночные ферменты в норме, детоксикационная функция печени не нарушена.
              Рекомендуется сфокусироваться на восполнении дефицита железа и кофакторов.
            </p>
          </CardContent>
        </Card>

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
                    <td className="px-6 py-4 font-bold text-slate-800">
                      {row.result}
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      {row.unit}
                    </td>
                    <td className="px-6 py-4 text-slate-500 font-mono text-xs">
                      {row.reference}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2 py-1 rounded bg-slate-100 text-slate-700 font-mono text-xs font-medium">
                        {row.optimum}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {row.status === 'critical_low' && (
                        <div className="flex items-start gap-2 text-amber-700 bg-amber-50 p-2 rounded-lg border border-amber-100">
                          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                          <span className="text-xs leading-snug">{row.comment}</span>
                        </div>
                      )}
                      {row.status === 'low_alert' && (
                         <div className="flex items-start gap-2 text-slate-700">
                           <ArrowRight className="h-4 w-4 shrink-0 mt-0.5 text-amber-500 rotate-45" />
                           <span className="text-xs leading-snug">{row.comment}</span>
                         </div>
                      )}
                      {(row.status === 'optimal' || row.status === 'low_normal' || row.status === 'low') && (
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
