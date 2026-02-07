import { 
  Search, 
  Filter, 
  FileText, 
  ChevronRight, 
  Clock, 
  AlertCircle,
  CheckCircle2,
  MoreHorizontal,
  Loader2
} from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { Client, LabResult } from "@shared/schema";
import { useMemo } from "react";

export default function LabsList() {
  const [_, setLocation] = useLocation();

  const { data: clients = [], isLoading: isLoadingClients } = useQuery<Client[]>({
    queryKey: ["/api/clients"],
  });

  const { data: labs = [], isLoading: isLoadingLabs } = useQuery<LabResult[]>({
    queryKey: ["/api/labs"],
  });

  const labReports = useMemo(() => {
    if (labs.length > 0) {
      return labs.map((lab, index) => {
        const client = clients.find(c => c.id === lab.clientId);
        return {
          id: lab.id,
          clientId: lab.clientId,
          clientName: client?.fullName || "Неизвестный",
          clientAvatar: client?.avatar,
          date: lab.date,
          title: lab.name,
          status: lab.status === "pending" ? "new" : "analyzed",
          alerts: index % 2 === 0 ? 3 : 0,
        };
      });
    }
    return clients.map((client, index) => ({
      id: `lab-${index + 1}`,
      clientId: client.id,
      clientName: client.fullName,
      clientAvatar: client.avatar,
      date: new Date(2024, 1, 15 - index).toLocaleDateString("ru-RU"),
      title: index % 2 === 0 ? "Расширенная биохимия + Щитовидная железа" : "Общий анализ крови + Ферритин",
      status: index % 3 === 0 ? "analyzed" : index % 3 === 1 ? "new" : "processing",
      alerts: index % 2 === 0 ? 3 : 0,
    }));
  }, [clients, labs]);

  if (isLoadingClients || isLoadingLabs) {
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
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Анализы</h1>
            <p className="text-muted-foreground mt-1">Реестр загруженных анализов и отчетов</p>
          </div>
          <div className="flex gap-2">
             <Button variant="outline" className="gap-2">
               <FileText className="h-4 w-4" /> Загрузить файл
             </Button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-xl border shadow-sm">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input className="pl-9 bg-slate-50 border-slate-200" placeholder="Поиск по клиенту или названию анализа..." />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <Button variant="outline" className="flex-1 md:flex-none">
              <Filter className="mr-2 h-4 w-4" /> Фильтры
            </Button>
          </div>
        </div>

        <Card className="border-t-4 border-t-blue-600 shadow-md">
          <CardHeader className="border-b bg-slate-50/30">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Список отчетов</CardTitle>
                <CardDescription>Загруженные бланки анализов от клиентов</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50 hover:bg-slate-50">
                  <TableHead className="w-[300px]">Клиент</TableHead>
                  <TableHead>Название панели / Файлы</TableHead>
                  <TableHead>Дата загрузки</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead>Критические значения</TableHead>
                  <TableHead className="text-right">Действия</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {labReports.map((report) => (
                  <TableRow 
                    key={report.id} 
                    className="cursor-pointer hover:bg-slate-50/50 group"
                    onClick={() => setLocation(`/labs/${report.id}`)}
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9 border border-slate-200">
                          <AvatarImage src={report.clientAvatar || undefined} />
                          <AvatarFallback>{report.clientName[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium text-slate-900 group-hover:text-blue-600 transition-colors">
                            {report.clientName}
                          </div>
                          <div className="text-xs text-muted-foreground">ID: {report.clientId}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-slate-400" />
                        <span className="font-medium text-slate-700">{report.title}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm text-slate-600 flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        {report.date}
                      </div>
                    </TableCell>
                    <TableCell>
                      {report.status === 'analyzed' && (
                        <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-emerald-200 shadow-none">
                          <CheckCircle2 className="mr-1 h-3 w-3" /> Разобран
                        </Badge>
                      )}
                      {report.status === 'new' && (
                        <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-blue-200 shadow-none">
                          Новый
                        </Badge>
                      )}
                      {report.status === 'processing' && (
                        <Badge variant="outline" className="text-amber-700 bg-amber-50 border-amber-200">
                          В обработке
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      {report.alerts > 0 ? (
                         <div className="flex items-center gap-1.5 text-destructive font-medium text-sm">
                           <AlertCircle className="h-4 w-4" />
                           {report.alerts} отклонений
                         </div>
                      ) : (
                        <span className="text-muted-foreground text-sm">-</span>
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
      </div>
    </MainLayout>
  );
}
