import { useParams } from "wouter";
import { 
  ArrowLeft, 
  Printer, 
  Download, 
  Share2,
  Calendar,
  User,
  FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MOCK_CLIENTS } from "@/lib/mockData";
import { Link } from "wouter";

// Reusing the structure from QuestionnaireReview but as a static report view
export default function SynopsisReport() {
  const { id } = useParams();
  // In a real app, we'd fetch the specific report by ID. 
  // For mock, we'll just use the first client or find one if the ID looks like a client ID.
  const clientId = id?.replace('syn-', '') || "1"; 
  const client = MOCK_CLIENTS.find(c => c.id === clientId) || MOCK_CLIENTS[0];
  
  const reportDate = new Date().toLocaleDateString("ru-RU", { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="min-h-screen bg-slate-50/50 p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
        
        {/* Toolbar */}
        <div className="flex items-center justify-between no-print">
          <Link href="/reports">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Назад к реестру
            </Button>
          </Link>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => window.print()}>
              <Printer className="mr-2 h-4 w-4" />
              Печать
            </Button>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              PDF
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="mr-2 h-4 w-4" />
              Поделиться
            </Button>
          </div>
        </div>

        {/* Report Paper */}
        <div className="bg-white shadow-lg border border-slate-200 rounded-xl overflow-hidden min-h-[1000px]">
          {/* Report Header */}
          <div className="bg-slate-900 text-white p-8 md:p-12">
            <div className="flex justify-between items-start">
              <div>
                <Badge className="bg-[#0E8C8C] hover:bg-[#0E8C8C] text-white border-none mb-4">
                  ОТЧЕТ СПЕЦИАЛИСТА
                </Badge>
                <h1 className="text-3xl md:text-4xl font-bold font-serif mb-2">Рабочая Тетрадь (Синопсис)</h1>
                <p className="text-slate-400">Первичный анализ кейса</p>
              </div>
              <div className="text-right hidden md:block">
                <div className="text-2xl font-bold text-[#0E8C8C]">+ Онлайн КЛИНИКА</div>
                <div className="text-sm text-slate-400 mt-1">Интегративная медицина</div>
              </div>
            </div>

            <Separator className="my-8 bg-slate-700" />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
              <div>
                <div className="text-slate-400 mb-1">Клиент</div>
                <div className="font-semibold text-lg">{client.fullName}</div>
              </div>
              <div>
                <div className="text-slate-400 mb-1">Дата отчета</div>
                <div className="font-semibold">{reportDate}</div>
              </div>
              <div>
                <div className="text-slate-400 mb-1">Специалист</div>
                <div className="font-semibold">Юлия Александровна</div>
              </div>
              <div>
                <div className="text-slate-400 mb-1">ID Отчета</div>
                <div className="font-semibold font-mono">{id || "SYN-2024-001"}</div>
              </div>
            </div>
          </div>

          {/* Report Content */}
          <div className="p-8 md:p-12 space-y-10">
            
            {/* Section 1: Synopsis Data */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 border-b pb-2 mb-6 flex items-center gap-3">
                <FileText className="h-6 w-6 text-[#0E8C8C]" />
                1. Сводные данные (Синопсис)
              </h2>
              
              <div className="grid gap-6">
                <div className="grid md:grid-cols-[200px_1fr] gap-4 border-b border-dashed pb-4">
                  <div className="font-semibold text-slate-500">Сведения о клиенте</div>
                  <div className="text-slate-900">
                    {client.gender === 'male' ? 'Мужчина' : 'Женщина'}, {client.age} лет. 
                    Профессия: Менеджер проектов. Работа сидячая, высокий уровень стресса.
                  </div>
                </div>

                <div className="grid md:grid-cols-[200px_1fr] gap-4 border-b border-dashed pb-4">
                  <div className="font-semibold text-slate-500">Основные жалобы</div>
                  <div className="text-slate-900">
                    Постоянная усталость во второй половине дня, сложно просыпаться по утрам. 
                    Тяга к сладкому после еды. Периодические вздутия живота.
                  </div>
                </div>

                <div className="grid md:grid-cols-[200px_1fr] gap-4 border-b border-dashed pb-4">
                  <div className="font-semibold text-slate-500">Семейный анамнез</div>
                  <div className="text-slate-900">
                    По материнской линии: Гипотиреоз, Варикоз.
                    По отцовской линии: Гипертония.
                  </div>
                </div>

                <div className="grid md:grid-cols-[200px_1fr] gap-4 border-b border-dashed pb-4">
                  <div className="font-semibold text-slate-500">Лекарства / БАДы</div>
                  <div className="text-slate-900">
                    Омега-3 (нерегулярно), Витамин D (2000 ME), Иногда ибупрофен при головных болях.
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: Functional Matrix */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 border-b pb-2 mb-6 flex items-center gap-3">
                <div className="h-6 w-6 rounded bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-xs">FM</div>
                2. Натуропатическая гипотеза
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-blue-50/50 border border-blue-100 p-5 rounded-lg">
                  <h3 className="text-blue-700 font-bold mb-3 uppercase text-sm tracking-wide">Предшественники</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-slate-700">
                    <li>Генетическая предрасположенность к нарушению детоксикации</li>
                    <li>Ранний отказ от грудного вскармливания</li>
                  </ul>
                </div>

                <div className="bg-red-50/50 border border-red-100 p-5 rounded-lg">
                  <h3 className="text-red-700 font-bold mb-3 uppercase text-sm tracking-wide">Триггеры</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-slate-700">
                    <li>Сильный стресс на работе 2 года назад</li>
                    <li>Курс антибиотиков в прошлом году</li>
                  </ul>
                </div>

                <div className="bg-purple-50/50 border border-purple-100 p-5 rounded-lg">
                  <h3 className="text-purple-700 font-bold mb-3 uppercase text-sm tracking-wide">Медиаторы</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-slate-700">
                    <li>Хроническое воспаление кишечника</li>
                    <li>Инсулинорезистентность</li>
                    <li>Дефицит магния</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 3: Systems & Plan */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 border-b pb-2 mb-6 flex items-center gap-3">
                <Calendar className="h-6 w-6 text-[#0E8C8C]" />
                3. План действий
              </h2>

              <div className="space-y-6">
                <div className="bg-slate-50 p-6 rounded-lg border">
                  <h3 className="font-semibold text-lg mb-3">Системы под стрессом</h3>
                  <p className="text-slate-700 leading-relaxed">
                    Надпочечники (Хронический стресс), ЖКТ (Дисбиоз?), Детоксикация (Печень перегружена).
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-emerald-50/50 p-6 rounded-lg border border-emerald-100">
                    <h3 className="font-semibold text-lg mb-3 text-emerald-800">Терапевтические цели</h3>
                    <ol className="list-decimal list-inside space-y-2 text-slate-700">
                      <li>Восстановление режима сна и бодрствования.</li>
                      <li>Поддержка надпочечников (адаптогены).</li>
                      <li>Коррекция рациона (убрать сахар/глютен на 4 недели).</li>
                      <li>Восполнение базовых дефицитов.</li>
                    </ol>
                  </div>

                  <div className="bg-amber-50/50 p-6 rounded-lg border border-amber-100">
                    <h3 className="font-semibold text-lg mb-3 text-amber-800">Рекомендуемые анализы</h3>
                    <ul className="list-disc list-inside space-y-2 text-slate-700">
                      <li>ОАК с лейкоцитарной формулой</li>
                      <li>Ферритин, В12, Фолиевая кислота</li>
                      <li>Панель щитовидной железы (ТТГ, Т3, Т4, АТ-ТПО)</li>
                      <li>Гомоцистеин</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Footer */}
            <div className="mt-12 pt-8 border-t flex justify-between items-center text-sm text-slate-500">
              <div>
                Сформировано автоматически системой "Онлайн КЛИНИКА"
              </div>
              <div className="text-right">
                Стр. 1 из 1
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}