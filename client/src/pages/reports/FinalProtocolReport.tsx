import { useParams, Link } from "wouter";
import { 
  ArrowLeft, 
  Printer, 
  Download, 
  Share2,
  Calendar,
  User,
  Activity,
  Utensils,
  CheckCircle2,
  Clock,
  Target,
  FileText,
  FlaskConical,
  HeartPulse,
  Leaf
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MOCK_CLIENTS } from "@/lib/mockData";

export default function FinalProtocolReport() {
  const { id } = useParams();
  const clientId = "1"; // Mock ID
  const client = MOCK_CLIENTS[0];
  const currentDate = new Date().toLocaleDateString("ru-RU", { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="min-h-screen bg-slate-50/50 p-8 font-sans print:p-0 print:bg-white">
      <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500 print:space-y-0">
        
        {/* Toolbar - Hidden in Print */}
        <div className="flex items-center justify-between no-print">
          <Link href="/reports">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Назад к отчетам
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
          </div>
        </div>

        {/* Report Document */}
        <div className="bg-white shadow-lg border border-slate-200 rounded-xl overflow-hidden print:shadow-none print:border-none print:rounded-none">
          
          {/* Cover Page */}
          <div className="bg-[#0E8C8C] text-white p-16 md:p-24 min-h-[400px] flex flex-col justify-between relative overflow-hidden print:min-h-[100vh] print:p-20">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6 opacity-90">
                <div className="h-10 w-10 bg-white/20 rounded-lg flex items-center justify-center text-white font-bold text-xl">+</div>
                <div className="text-xl font-medium tracking-wide uppercase">Онлайн КЛИНИКА</div>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold font-serif leading-tight mb-4">
                Персональная<br />Стратегия<br />Здоровья
              </h1>
              <p className="text-xl text-emerald-100 font-light max-w-lg mt-6">
                Комплексный план восстановления и оптимизации вашего здоровья
              </p>
            </div>
            
            <div className="relative z-10 grid gap-8 border-t border-emerald-400/30 pt-8 mt-12">
              <div className="grid grid-cols-2 gap-12">
                <div>
                  <div className="text-emerald-200 text-sm uppercase tracking-wider mb-2">Клиент</div>
                  <div className="text-2xl font-semibold">{client.fullName}</div>
                </div>
                <div>
                  <div className="text-emerald-200 text-sm uppercase tracking-wider mb-2">Дата</div>
                  <div className="text-2xl font-semibold">{currentDate}</div>
                </div>
              </div>
            </div>

            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-emerald-900/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          </div>

          <div className="p-12 md:p-16 space-y-12 max-w-4xl mx-auto print:p-12">
            
            {/* 1. Информация о клиенте */}
            <section className="break-inside-avoid">
              <h2 className="text-2xl font-bold text-[#0E8C8C] border-b-2 border-[#0E8C8C]/20 pb-2 mb-6 uppercase tracking-wide flex items-center gap-3">
                <User className="h-6 w-6" /> 1. Информация о клиенте
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-slate-50 p-6 rounded-lg border border-slate-100">
                <div>
                  <span className="text-xs uppercase text-slate-500 font-bold block mb-1">Возраст</span>
                  <span className="text-lg text-slate-900">{client.age} лет</span>
                </div>
                <div>
                  <span className="text-xs uppercase text-slate-500 font-bold block mb-1">Пол</span>
                  <span className="text-lg text-slate-900">{client.gender === 'male' ? 'Мужской' : 'Женский'}</span>
                </div>
                <div>
                  <span className="text-xs uppercase text-slate-500 font-bold block mb-1">Вес</span>
                  <span className="text-lg text-slate-900">-- кг</span>
                </div>
                <div>
                  <span className="text-xs uppercase text-slate-500 font-bold block mb-1">Рост</span>
                  <span className="text-lg text-slate-900">-- см</span>
                </div>
              </div>
            </section>

            {/* 2. Дневник питания (Summary) */}
            <section className="break-inside-avoid">
              <h2 className="text-2xl font-bold text-[#0E8C8C] border-b-2 border-[#0E8C8C]/20 pb-2 mb-6 uppercase tracking-wide flex items-center gap-3">
                <Utensils className="h-6 w-6" /> 2. Анализ питания
              </h2>
              <div className="bg-white border border-dashed border-slate-300 rounded-lg p-6 min-h-[150px] flex items-center justify-center text-slate-400">
                [Сводный анализ текущего рациона питания]
              </div>
            </section>

            {/* 3. Линия жизни */}
            <section className="break-inside-avoid">
              <h2 className="text-2xl font-bold text-[#0E8C8C] border-b-2 border-[#0E8C8C]/20 pb-2 mb-6 uppercase tracking-wide flex items-center gap-3">
                <Clock className="h-6 w-6" /> 3. Линия жизни
              </h2>
              <div className="bg-white border border-dashed border-slate-300 rounded-lg p-6 min-h-[150px] flex items-center justify-center text-slate-400">
                [Графическое отображение ключевых событий здоровья]
              </div>
            </section>

            {/* 4. Направления на исследования */}
            <section className="break-inside-avoid">
              <h2 className="text-2xl font-bold text-[#0E8C8C] border-b-2 border-[#0E8C8C]/20 pb-2 mb-6 uppercase tracking-wide flex items-center gap-3">
                <FileText className="h-6 w-6" /> 4. Направления на исследования
              </h2>
              <div className="space-y-4">
                <div className="bg-blue-50/50 p-4 rounded-lg border border-blue-100">
                  <h3 className="font-bold text-blue-800 mb-2">Лабораторная диагностика</h3>
                  <ul className="list-disc list-inside space-y-2 text-slate-700">
                    <li>Общий анализ крови (развернутый) + СОЭ</li>
                    <li>Биохимия: Общий белок, Альбумин, АЛТ, АСТ, ГГТ, Билирубин (фракции)</li>
                    <li>Ферритин, Сывороточное железо</li>
                    <li>Витамин D (25-OH)</li>
                    <li>[Место для дополнительных назначений...]</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 5. Подготовка к анализам */}
            <section className="break-inside-avoid">
              <h2 className="text-2xl font-bold text-[#0E8C8C] border-b-2 border-[#0E8C8C]/20 pb-2 mb-6 uppercase tracking-wide flex items-center gap-3">
                <FlaskConical className="h-6 w-6" /> 5. Подготовка к анализам
              </h2>
              <div className="bg-slate-50 p-6 rounded-lg border border-slate-100 text-slate-700 space-y-3">
                <p><strong>Общие правила:</strong> Сдавать кровь строго натощак (8-12 часов голода). Воду пить можно.</p>
                <p><strong>За 24 часа:</strong> Исключить алкоголь, жирную пищу, интенсивные тренировки.</p>
                <p><strong>Лекарства/БАДы:</strong> Отменить прием БАДов за 48 часов (кроме жизненно необходимых).</p>
                <p className="text-slate-400 italic mt-4">[Специфические рекомендации...]</p>
              </div>
            </section>

             {/* 6. Динамика лабораторных анализов */}
             <section className="break-inside-avoid">
              <h2 className="text-2xl font-bold text-[#0E8C8C] border-b-2 border-[#0E8C8C]/20 pb-2 mb-6 uppercase tracking-wide flex items-center gap-3">
                <Activity className="h-6 w-6" /> 6. Динамика анализов
              </h2>
              <div className="bg-white border border-dashed border-slate-300 rounded-lg p-6 min-h-[150px] flex items-center justify-center text-slate-400">
                [Таблица сравнения предыдущих и текущих показателей]
              </div>
            </section>

            {/* 7. Системы тела в дисбалансе */}
            <section className="break-inside-avoid">
              <h2 className="text-2xl font-bold text-[#0E8C8C] border-b-2 border-[#0E8C8C]/20 pb-2 mb-6 uppercase tracking-wide flex items-center gap-3">
                <HeartPulse className="h-6 w-6" /> 7. Системы тела в дисбалансе
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border rounded-lg p-4">
                  <h3 className="font-bold text-slate-800 mb-2">Приоритет 1: ЖКТ</h3>
                  <p className="text-sm text-slate-600 mb-2">Вздутие, нарушение усвоения, дисбиоз.</p>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-red-400 w-3/4"></div>
                  </div>
                </div>
                <div className="border rounded-lg p-4">
                  <h3 className="font-bold text-slate-800 mb-2">Приоритет 2: Детоксикация</h3>
                  <p className="text-sm text-slate-600 mb-2">Нагрузка на печень, фазы детокса.</p>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-400 w-1/2"></div>
                  </div>
                </div>
              </div>
            </section>

            {/* 8. SMART-цели */}
            <section className="break-inside-avoid">
              <h2 className="text-2xl font-bold text-[#0E8C8C] border-b-2 border-[#0E8C8C]/20 pb-2 mb-6 uppercase tracking-wide flex items-center gap-3">
                <Target className="h-6 w-6" /> 8. SMART-цели
              </h2>
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold shrink-0">1</div>
                  <div className="pt-1 border-b border-dashed border-slate-200 w-full pb-2">
                    <div className="font-semibold text-slate-900">Цель №1</div>
                    <div className="text-slate-500 text-sm">[Описание конкретной, измеримой цели...]</div>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold shrink-0">2</div>
                  <div className="pt-1 border-b border-dashed border-slate-200 w-full pb-2">
                     <div className="font-semibold text-slate-900">Цель №2</div>
                     <div className="text-slate-500 text-sm">[Описание конкретной, измеримой цели...]</div>
                  </div>
                </div>
              </div>
            </section>

            {/* 9. Рекомендации по питанию */}
            <section className="break-inside-avoid">
              <h2 className="text-2xl font-bold text-[#0E8C8C] border-b-2 border-[#0E8C8C]/20 pb-2 mb-6 uppercase tracking-wide flex items-center gap-3">
                <Leaf className="h-6 w-6" /> 9. Рекомендации по питанию
              </h2>
              <div className="bg-emerald-50/30 border border-emerald-100 rounded-lg p-6 space-y-6">
                <div>
                  <h3 className="font-bold text-emerald-800 mb-2 uppercase text-sm">Рекомендуемый протокол</h3>
                  <p className="text-slate-700">[Название протокола, например: Палео, АИП, Средиземноморская...]</p>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white p-4 rounded border border-green-200">
                    <h4 className="font-bold text-green-700 mb-2 flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Добавить в рацион</h4>
                    <ul className="text-sm text-slate-600 space-y-1 list-disc list-inside">
                      <li>[Продукт 1]</li>
                      <li>[Продукт 2]</li>
                      <li>[Продукт 3]</li>
                    </ul>
                  </div>
                  <div className="bg-white p-4 rounded border border-red-200">
                    <h4 className="font-bold text-red-700 mb-2 flex items-center gap-2"><CheckCircle2 className="h-4 w-4 rotate-45" /> Исключить / Ограничить</h4>
                    <ul className="text-sm text-slate-600 space-y-1 list-disc list-inside">
                      <li>[Продукт 1]</li>
                      <li>[Продукт 2]</li>
                      <li>[Продукт 3]</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* 10. Протокол приёма нутрицевтиков */}
            <section className="break-inside-avoid">
              <h2 className="text-2xl font-bold text-[#0E8C8C] border-b-2 border-[#0E8C8C]/20 pb-2 mb-6 uppercase tracking-wide flex items-center gap-3">
                <FlaskConical className="h-6 w-6" /> 10. Протокол нутрицевтиков
              </h2>
              
              <div className="space-y-6">
                {/* Month 1 */}
                <div className="border rounded-lg overflow-hidden">
                  <div className="bg-slate-100 px-6 py-3 border-b font-bold text-slate-700">Этап 1 (Месяц 1)</div>
                  <div className="p-0">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-slate-500">
                        <tr>
                          <th className="px-6 py-2">Препарат</th>
                          <th className="px-6 py-2">Дозировка</th>
                          <th className="px-6 py-2">Время приема</th>
                          <th className="px-6 py-2">Примечание</th>
                          <th className="px-6 py-2">Ссылка</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        <tr>
                          <td className="px-6 py-3 font-medium">[Название]</td>
                          <td className="px-6 py-3">[Доза]</td>
                          <td className="px-6 py-3">[Утро/Вечер]</td>
                          <td className="px-6 py-3 text-slate-500">[Комментарий]</td>
                          <td className="px-6 py-3"><a href="#" className="text-blue-600 underline text-xs">Подробнее</a></td>
                        </tr>
                        <tr>
                          <td className="px-6 py-3 font-medium">[Название]</td>
                          <td className="px-6 py-3">[Доза]</td>
                          <td className="px-6 py-3">[Утро/Вечер]</td>
                          <td className="px-6 py-3 text-slate-500">[Комментарий]</td>
                          <td className="px-6 py-3"><a href="#" className="text-blue-600 underline text-xs">Подробнее</a></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Month 2 */}
                <div className="border rounded-lg overflow-hidden opacity-80">
                  <div className="bg-slate-100 px-6 py-3 border-b font-bold text-slate-700">Этап 2 (Месяц 2)</div>
                  <div className="p-6 text-center text-slate-400 border-dashed italic">
                    [План на второй месяц...]
                  </div>
                </div>
                
                 {/* Month 3 */}
                 <div className="border rounded-lg overflow-hidden opacity-60">
                  <div className="bg-slate-100 px-6 py-3 border-b font-bold text-slate-700">Этап 3 (Месяц 3)</div>
                  <div className="p-6 text-center text-slate-400 border-dashed italic">
                    [План на третий месяц...]
                  </div>
                </div>
              </div>
            </section>

            {/* 11. Общие правила по стилю жизни */}
            <section className="break-inside-avoid">
              <h2 className="text-2xl font-bold text-[#0E8C8C] border-b-2 border-[#0E8C8C]/20 pb-2 mb-6 uppercase tracking-wide flex items-center gap-3">
                <Leaf className="h-6 w-6" /> 11. Стиль жизни (Lifestyle)
              </h2>
              
              <div className="space-y-6">
                <Card>
                   <CardHeader className="bg-slate-50 border-b py-3">
                     <CardTitle className="text-base font-bold text-[#0E8C8C]">Критерии здорового питания</CardTitle>
                   </CardHeader>
                   <CardContent className="p-0">
                     <textarea 
                       className="w-full min-h-[150px] p-4 text-sm text-slate-700 resize-y focus:outline-none border-0 font-sans"
                       defaultValue={`1. Употреблять с каждой едой продукты с высоким содержанием нутриентов в пересчете на калории. Выбирайте себе пищу с низкой удельной калорийной плотностью и с высокой плотностью нутриентов (клетчатка, витамины, антиоксиданты, макро- и микроэлементы). ПолноЦЕННОЕ, здоровое питание с учетом МАКРО и МИКРОнутриентов, с хорошими дозами овощей, зелени, клетчатки и т.д., но без переедания, без «пустых» (сладости, мучное) и «скрытых» калорий (соусы, кофе из старбакса), без трансжиров.

2. Снизить употребление «токсичных» продуктов, которые будут усиливать продукцию свободных радикалов, вызывать гликацию коллагена, способствовать тому, что ваша «биохимия» продолжает голодать и нарастает клеточная интоксикация.`}
                     />
                   </CardContent>
                </Card>

                <Card>
                   <CardHeader className="bg-slate-50 border-b py-3">
                     <CardTitle className="text-base font-bold text-[#0E8C8C]">Элиминационная стратегия</CardTitle>
                   </CardHeader>
                   <CardContent className="p-0">
                     <textarea 
                       className="w-full min-h-[200px] p-4 text-sm text-slate-700 resize-y focus:outline-none border-0 font-sans"
                       defaultValue={`Исключение ПРОвоспалительной группы продуктов: глютена и животной молочной продукции. Минимум на 6-9 недель, а затем добавлять по одному продукту в 5-7 дней, отслеживая реакции.

Симптомы для отслеживания:
- Стул, газообразование, состояние ЖКТ
- Уровень энергии, сон, концентрация, настроение
- Пульс, головные боли, одышка
- Стекание слизи по задней стенке глотки, звон в ушах
- Кожные реакции (зуд), боли в спине

Состояние кишечника многих из нас таково, что молочные и глютеновые белки не расщепляются до конца. Переформировать свои зависимости и привычки занимает 40 дней.`}
                     />
                   </CardContent>
                </Card>

                <Card>
                   <CardHeader className="bg-slate-50 border-b py-3">
                     <CardTitle className="text-base font-bold text-[#0E8C8C]">Пищевые непереносимости (IgG4)</CardTitle>
                   </CardHeader>
                   <CardContent className="p-0">
                     <textarea 
                       className="w-full min-h-[150px] p-4 text-sm text-slate-700 resize-y focus:outline-none border-0 font-sans"
                       defaultValue={`Рекомендация для более точного рациона: сделать анализ для определения ПИЩЕВЫХ НЕПЕРЕНОСИМОСТЕЙ IgG4 (не путать с IgE аллергией).

Это реакции замедленного типа (1-14 дней после приема триггера). Последствия таких реакций держатся от 2 недель до 6 мес. Проявляются неочевидными симптомами:
- Атаксия, головокружение, панические атаки
- Недержание мочи, судороги, агрессия/раздражительность
- Мигрени, ларингиты, хроническая заложенность носа
- "Красные глаза", воспаление суставов`}
                     />
                   </CardContent>
                </Card>

                <Card>
                   <CardHeader className="bg-slate-50 border-b py-3">
                     <CardTitle className="text-base font-bold text-[#0E8C8C]">Домашний тест (Пульс)</CardTitle>
                   </CardHeader>
                   <CardContent className="p-0">
                     <textarea 
                       className="w-full min-h-[100px] p-4 text-sm text-slate-700 resize-y focus:outline-none border-0 font-sans"
                       defaultValue={`Измерьте пульс перед едой, затем через 30, 60 мин и 2 часа после еды.

Если результат превышает пульс перед едой на 7-10 и более ударов — это означает высокую чувствительность к съеденному продукту (воспалительная реакция кишечника и выброс стресс-гормонов надпочечниками).`}
                     />
                   </CardContent>
                </Card>
              </div>
            </section>

             {/* 12. Направления для будущей работы */}
             <section className="break-inside-avoid">
              <h2 className="text-2xl font-bold text-[#0E8C8C] border-b-2 border-[#0E8C8C]/20 pb-2 mb-6 uppercase tracking-wide flex items-center gap-3">
                <Target className="h-6 w-6" /> 12. Вектор развития
              </h2>
              <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                <p className="text-slate-700">[Описание долгосрочных целей и стратегии...]</p>
              </div>
            </section>

            {/* 13. Контрольная консультация */}
            <section className="break-inside-avoid">
              <h2 className="text-2xl font-bold text-[#0E8C8C] border-b-2 border-[#0E8C8C]/20 pb-2 mb-6 uppercase tracking-wide flex items-center gap-3">
                <Calendar className="h-6 w-6" /> 13. Контрольная точка
              </h2>
              <div className="bg-[#0E8C8C]/10 border border-[#0E8C8C]/20 p-8 rounded-xl text-center">
                <p className="text-lg font-medium text-[#0E8C8C] mb-2">Рекомендуемая дата следующей встречи:</p>
                <div className="text-3xl font-bold text-slate-800 mb-4">[Через 4-6 недель]</div>
                <p className="text-slate-600 text-sm max-w-md mx-auto">
                  На консультации мы оценим динамику симптомов, проверим переносимость протокола и при необходимости скорректируем стратегию.
                </p>
              </div>
            </section>

          </div>
          
          {/* Footer */}
          <div className="bg-slate-900 text-slate-400 p-8 text-center text-sm print:bg-white print:text-slate-500 print:border-t">
            <p className="mb-2">© Онлайн КЛИНИКА. Персональная стратегия здоровья.</p>
            <p>Данный документ носит рекомендательный характер и не является заменой врачебного назначения.</p>
          </div>
        </div>
      </div>
    </div>
  );
}