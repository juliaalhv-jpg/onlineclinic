import { 
  FileText, 
  Search, 
  Filter, 
  Download,
  Calendar,
  User,
  ChevronRight,
  MoreHorizontal
} from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MOCK_CLIENTS } from "@/lib/mockData";
import { Link } from "wouter";

// Mock Synopses Data derived from clients
const MOCK_SYNOPSES = MOCK_CLIENTS.map((client, index) => ({
  id: `syn-${index + 1}`,
  clientId: client.id,
  clientName: client.fullName,
  clientAvatar: client.avatar,
  date: new Date(2024, 1, 10 - index).toLocaleDateString("ru-RU"),
  status: index % 3 === 0 ? "completed" : index % 3 === 1 ? "draft" : "review",
  type: "Синопсис (Первичный)",
  author: "Александр Иванов"
}));

export default function ReportsPage() {
  return (
    <MainLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Отчеты</h1>
            <p className="text-muted-foreground mt-1">Реестр отчетов и синопсисов по клиентам</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" /> Экспорт
            </Button>
            <Button className="bg-[#0E8C8C] hover:bg-[#0C7A7A]">
              <FileText className="mr-2 h-4 w-4" /> Создать отчет
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-xl border shadow-sm">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input className="pl-9 bg-slate-50 border-slate-200" placeholder="Поиск по клиенту или названию отчета..." />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <Button variant="outline" className="flex-1 md:flex-none">
              <Filter className="mr-2 h-4 w-4" /> Фильтры
            </Button>
            <Button variant="outline" className="flex-1 md:flex-none">
              <Calendar className="mr-2 h-4 w-4" /> Период
            </Button>
          </div>
        </div>

        {/* First Tile: Synopses Registry */}
        <Card className="border-t-4 border-t-[#0E8C8C] shadow-md">
          <CardHeader className="border-b bg-slate-50/30">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Реестр Синопсисов</CardTitle>
                <CardDescription>Сводная таблица всех заполненных рабочих тетрадей (синопсисов)</CardDescription>
              </div>
              <Badge variant="outline" className="bg-[#0E8C8C]/10 text-[#0E8C8C] border-[#0E8C8C]/20">
                Всего: {MOCK_SYNOPSES.length}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50 hover:bg-slate-50">
                  <TableHead className="w-[300px]">Клиент</TableHead>
                  <TableHead>Тип отчета</TableHead>
                  <TableHead>Дата создания</TableHead>
                  <TableHead>Автор</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead className="text-right">Действия</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_SYNOPSES.map((report) => (
                  <TableRow key={report.id} className="cursor-pointer hover:bg-slate-50/50 group">
                    <TableCell>
                      <Link href={`/patients/${report.clientId}`}>
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-full bg-slate-100 overflow-hidden">
                            <img src={report.clientAvatar} alt="" className="h-full w-full object-cover" />
                          </div>
                          <div>
                            <div className="font-medium text-slate-900 group-hover:text-[#0E8C8C] transition-colors">
                              {report.clientName}
                            </div>
                            <div className="text-xs text-muted-foreground">ID: {report.clientId}</div>
                          </div>
                        </div>
                      </Link>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-slate-400" />
                        <span className="font-medium text-slate-700">{report.type}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm text-slate-600">{report.date}</div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                         <div className="h-6 w-6 rounded-full bg-indigo-100 flex items-center justify-center text-[10px] font-bold text-indigo-700">
                           АИ
                         </div>
                         <span className="text-sm text-slate-600">{report.author}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {report.status === 'completed' && (
                        <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-emerald-200 shadow-none">
                          Готов
                        </Badge>
                      )}
                      {report.status === 'draft' && (
                        <Badge variant="outline" className="text-slate-600 bg-slate-100 border-slate-200">
                          Черновик
                        </Badge>
                      )}
                      {report.status === 'review' && (
                        <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-amber-200 shadow-none">
                          На проверке
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-900">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Other potential report tiles placeholder */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="hover:shadow-md transition-shadow cursor-pointer group">
            <CardHeader>
              <CardTitle className="group-hover:text-[#0E8C8C] transition-colors">Статистика по протоколам</CardTitle>
              <CardDescription>Эффективность назначений</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-32 bg-slate-50 rounded-lg flex items-center justify-center border border-dashed">
                <span className="text-muted-foreground text-sm">График эффективности</span>
              </div>
            </CardContent>
          </Card>
          
          <Card className="hover:shadow-md transition-shadow cursor-pointer group">
            <CardHeader>
              <CardTitle className="group-hover:text-[#0E8C8C] transition-colors">Финансовый отчет</CardTitle>
              <CardDescription>Доходы от консультаций</CardDescription>
            </CardHeader>
            <CardContent>
               <div className="h-32 bg-slate-50 rounded-lg flex items-center justify-center border border-dashed">
                <span className="text-muted-foreground text-sm">График доходов</span>
              </div>
            </CardContent>
          </Card>

           <Card className="hover:shadow-md transition-shadow cursor-pointer group">
            <CardHeader>
              <CardTitle className="group-hover:text-[#0E8C8C] transition-colors">Активность клиентов</CardTitle>
              <CardDescription>Заполнение дневников и анкет</CardDescription>
            </CardHeader>
            <CardContent>
               <div className="h-32 bg-slate-50 rounded-lg flex items-center justify-center border border-dashed">
                <span className="text-muted-foreground text-sm">График активности</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}