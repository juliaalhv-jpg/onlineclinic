import { useState } from "react";
import { 
  FileText, 
  ChevronDown, 
  ChevronUp, 
  MessageSquare, 
  AlertTriangle,
  Save,
  CheckCircle2,
  Clock,
  Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { QUESTIONNAIRE_STRUCTURE } from "@/lib/mockQuestionnaire";
import type { Client } from "@shared/schema";

interface QuestionnaireReviewProps {
  client?: Client;
}

export function QuestionnaireReview({ client }: QuestionnaireReviewProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    "synopsis": true,
    "diet-assessment": true,
    "hypothesis": true
  });

  const toggleSection = (id: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* 1. Client's Filled Questionnaire with Comments */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Ответы клиента</h2>
          <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-200">
            Заполнено 100%
          </Badge>
        </div>

        {QUESTIONNAIRE_STRUCTURE.map((section) => (
          <Card key={section.id} className="border border-slate-200 shadow-sm">
            <CardHeader className="bg-slate-50/50 py-3 cursor-pointer" onClick={() => toggleSection(section.id)}>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-semibold">{section.title}</CardTitle>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  {expandedSections[section.id] ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </Button>
              </div>
            </CardHeader>
            {expandedSections[section.id] && (
              <CardContent className="p-6 space-y-6">
                {/* Mock answers for demonstration */}
                <div className="grid gap-6 md:grid-cols-2">
                  {section.questions.slice(0, 4).map(q => (
                    <div key={q.id} className="space-y-1">
                      <p className="text-xs font-medium text-muted-foreground uppercase">{q.text}</p>
                      <p className="text-sm font-medium border-b border-dashed pb-1">
                        {q.id.includes("name") ? (client?.fullName ?? "—") : 
                         q.id.includes("age") ? (client?.age != null ? String(client.age) : "—") : 
                         q.id.includes("gender") ? (client?.gender === "female" ? "Женский" : client?.gender === "male" ? "Мужской" : "—") :
                         q.id.includes("phone") ? (client?.phone || "—") :
                         q.id.includes("email") ? (client?.email || "—") :
                         "—"}
                      </p>
                    </div>
                  ))}
                </div>
                
                {/* Specialist Comment for this section */}
                <div className="bg-amber-50/50 border border-amber-100 rounded-lg p-4 mt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare className="h-4 w-4 text-amber-600" />
                    <span className="text-sm font-semibold text-amber-800">Комментарий специалиста</span>
                  </div>
                  <Textarea 
                    placeholder={`Ваши заметки по разделу "${section.title}"...`} 
                    className="bg-white border-amber-200 focus-visible:ring-amber-200 min-h-[80px]"
                  />
                </div>
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      <Separator className="my-8" />

      {/* 2. Specialist Worksheet (Synopsis) */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-slate-900">Рабочая тетрадь специалиста</h2>
        
        {/* Synopsis Section */}
        <Card className="border-t-4 border-t-[#0E8C8C]" id="synopsis-section">
          <CardHeader className="bg-slate-50/30">
            <CardTitle>Синопсис</CardTitle>
            <CardDescription>
              В синопсисе должны быть изложены факты, которые вы собрали по данному кейсу. 
              Пожалуйста, не интерпретируйте их на данном этапе.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            <div className="grid gap-4">
              <div className="grid md:grid-cols-[1fr_2fr] gap-4 items-start">
                <Label className="pt-2">Сведения о клиенте:</Label>
                <Textarea className="min-h-[60px]" placeholder="Возраст, пол, профессия..." />
              </div>
              <div className="grid md:grid-cols-[1fr_2fr] gap-4 items-start">
                <Label className="pt-2">Краткое описание жалоб:</Label>
                <Textarea className="min-h-[80px]" placeholder="Основные симптомы..." />
              </div>
              <div className="grid md:grid-cols-[1fr_2fr] gap-4 items-start">
                <Label className="pt-2">Семейный медицинский анамнез:</Label>
                <Textarea className="min-h-[80px]" placeholder="Наследственные заболевания..." />
              </div>
              <div className="grid md:grid-cols-[1fr_2fr] gap-4 items-start">
                <Label className="pt-2">Лекарства / Биодобавки:</Label>
                <Textarea className="min-h-[80px]" placeholder="Текущий прием препаратов..." />
              </div>
            </div>

            <Separator />

            <div className="grid gap-4">
              <div className="grid md:grid-cols-[1fr_2fr] gap-4 items-start">
                <Label className="pt-2">Детские болезни:</Label>
                <Textarea className="min-h-[60px]" />
              </div>
              <div className="grid md:grid-cols-[1fr_2fr] gap-4 items-start">
                <Label className="pt-2">Текущий обзор систем клиента (включая физикальный осмотр):</Label>
                <Textarea className="min-h-[80px]" />
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-3 pt-4">
              <Label className="font-semibold">Временная шкала: Укажите ключевые моменты в жизни и начало проблем (0-110 лет)</Label>
              <div className="flex flex-wrap gap-1 text-[10px] p-4 bg-slate-50 rounded-lg border">
                {Array.from({ length: 110 }, (_, i) => i + 1).map(year => (
                  <div key={year} className="flex items-center gap-1 w-8">
                    <input type="checkbox" id={`year-${year}`} className="h-3 w-3 rounded border-gray-300" />
                    <label htmlFor={`year-${year}`} className="text-slate-500 cursor-pointer">{year}</label>
                  </div>
                ))}
              </div>
            </div>

            {/* Red Flags */}
            <div className="space-y-3 pt-4">
              <div className="flex items-center justify-between">
                <Label className="font-semibold text-destructive flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4" /> Симптомы красного флага
                </Label>
                <div className="flex items-center gap-2">
                  <Checkbox id="cover-letter" />
                  <Label htmlFor="cover-letter">Сопроводительное письмо</Label>
                </div>
              </div>
              <Textarea className="min-h-[80px] border-destructive/20 focus-visible:ring-destructive/20" placeholder="Проверьте наличие любых симптомов красного флага..." />
            </div>

            {/* Interactions */}
            <div className="space-y-3 pt-4">
              <Label className="font-semibold">Взаимодействие между лекарствами, питательными веществами и растениями</Label>
              <Textarea className="min-h-[80px]" placeholder="Проверьте наличие возможных взаимодействий..." />
            </div>
          </CardContent>
        </Card>

        {/* Diet Assessment */}
        <Card>
          <CardHeader className="bg-slate-50/30">
            <CardTitle>Оценка рациона и потребностей</CardTitle>
          </CardHeader>
          <CardContent className="space-y-8 pt-6">
            {/* Matrix */}
            <div>
               <Label className="mb-4 block">Оценка текущего рациона питания (Высокий / Средний / Низкий)</Label>
               <div className="overflow-x-auto">
                 <table className="w-full text-sm">
                   <thead>
                     <tr className="border-b">
                       <th className="text-left py-2 font-medium text-muted-foreground w-1/3">Нутриент</th>
                       <th className="text-center py-2 w-16">В</th>
                       <th className="text-center py-2 w-16">С</th>
                       <th className="text-center py-2 w-16">Н</th>
                       <th className="text-left py-2 font-medium text-muted-foreground pl-8">Нутриент</th>
                       <th className="text-center py-2 w-16">В</th>
                       <th className="text-center py-2 w-16">С</th>
                       <th className="text-center py-2 w-16">Н</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y">
                     {[
                       ["Белок", "Насыщенные жиры"],
                       ["Животный белок", "Трансжиры"],
                       ["Растительный белок", "Углеводы"],
                       ["Рыба", "Сложные углеводы"],
                       ["Жиры", "Рафинированные углеводы"],
                       ["Омега-3", "Зерновые"],
                       ["Омега-6", "Потребление овощей"]
                     ].map(([left, right], idx) => (
                       <tr key={idx} className="hover:bg-slate-50/50">
                         <td className="py-2">{left}</td>
                         <td className="text-center"><input type="radio" name={`l-${idx}`} /></td>
                         <td className="text-center"><input type="radio" name={`l-${idx}`} /></td>
                         <td className="text-center"><input type="radio" name={`l-${idx}`} /></td>
                         <td className="py-2 pl-8">{right}</td>
                         <td className="text-center"><input type="radio" name={`r-${idx}`} /></td>
                         <td className="text-center"><input type="radio" name={`r-${idx}`} /></td>
                         <td className="text-center"><input type="radio" name={`r-${idx}`} /></td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Другие важные моменты, касающиеся рациона питания:</Label>
                <Textarea className="min-h-[60px]" />
              </div>
              <div className="space-y-2">
                <Label>Потенциальная недостаточность макро- и микронутриентов:</Label>
                <div className="grid gap-2">
                  <Input placeholder="МАКРОНУТРИЕНТЫ" />
                  <Input placeholder="МИКРОНУТРИЕНТЫ" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Naturopathic Hypothesis (Matrix) */}
        <Card className="border-t-4 border-t-purple-600">
          <CardHeader className="bg-slate-50/30">
            <CardTitle>Натуропатическая гипотеза</CardTitle>
            <CardDescription>
              Определите предшественники, триггеры и медиаторы. Выделите системы, требующие поддержки.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            <div className="space-y-2">
              <Label className="text-blue-600 font-semibold">Предшественники (Факторы генетики/конституции):</Label>
              <Textarea className="min-h-[80px] border-blue-100 bg-blue-50/10" />
            </div>
            <div className="space-y-2">
              <Label className="text-red-600 font-semibold">Триггеры (Запускающие события):</Label>
              <Textarea className="min-h-[80px] border-red-100 bg-red-50/10" />
            </div>
            <div className="space-y-2">
              <Label className="text-purple-600 font-semibold">Медиаторы (Поддерживающие факторы):</Label>
              <Textarea className="min-h-[80px] border-purple-100 bg-purple-50/10" />
            </div>
          </CardContent>
        </Card>

        {/* Systems and Plan */}
        <Card>
          <CardContent className="space-y-6 pt-6">
             <div className="grid md:grid-cols-2 gap-4">
               <div className="space-y-2">
                 <Label>Система под стрессом</Label>
                 <Textarea className="min-h-[100px]" />
               </div>
               <div className="space-y-2">
                 <Label>Факторы, вызывающие стресс / почему?</Label>
                 <Textarea className="min-h-[100px]" />
               </div>
             </div>

             <div className="space-y-2">
               <Label className="font-semibold">Рекомендуемые направления к врачу и анализы</Label>
               <Textarea className="min-h-[80px]" placeholder="Направление к врачу общей практики / анализы..." />
               <Textarea className="min-h-[60px]" placeholder="Другие анализы..." />
             </div>

             <div className="space-y-2">
               <Label className="font-semibold text-emerald-700">Терапевтические цели</Label>
               <p className="text-xs text-muted-foreground mb-2">
                 Постарайтесь ограничиться только ключевыми целями, расположив их в порядке важности.
               </p>
               <Textarea className="min-h-[100px] border-emerald-100 bg-emerald-50/10" />
             </div>

             <div className="space-y-2">
               <Label className="font-semibold">Соображения на будущее</Label>
               <Textarea className="min-h-[60px]" />
             </div>
          </CardContent>
        </Card>
      </div>

      {/* Floating Save Button */}
      <div className="sticky bottom-4 flex justify-end">
        <Button className="shadow-lg bg-[#0E8C8C] hover:bg-[#0C7A7A] px-8">
          <Save className="mr-2 h-4 w-4" />
          Сохранить работу
        </Button>
      </div>
    </div>
  );
}