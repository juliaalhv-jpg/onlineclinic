import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { 
  Users, 
  FileText, 
  ArrowRight, 
  Plus, 
  Search,
  MoreHorizontal,
  Phone,
  Calendar,
  Clock,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { Client } from "@shared/schema";

const STAGES = [
  { id: "new_lead", label: "Новый лид", color: "bg-blue-100 text-blue-700" },
  { id: "questionnaire_in_progress", label: "Анкеты в работе", color: "bg-amber-100 text-amber-700" },
  { id: "active_client", label: "Активные клиенты", color: "bg-emerald-100 text-emerald-700" },
];

export default function CRM() {
  const [_, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");

  const { data: clients = [], isLoading } = useQuery<Client[]>({
    queryKey: ["/api/clients"],
  });

  const getClientsByStage = (stageId: string) => {
    return clients.filter(client => 
      client.crmStage === stageId && 
      (client.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
       client.email.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  };

  if (isLoading) {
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
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">CRM</h1>
            <p className="text-slate-500 mt-1">Управление потоком клиентов</p>
          </div>
          <div className="flex items-center gap-3">
             <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
              <Input
                type="search"
                placeholder="Поиск..."
                className="pl-9 bg-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button className="bg-[#0E8C8C] hover:bg-[#0C7A7A]" onClick={() => setLocation("/calendar")}>
              <Plus className="mr-2 h-4 w-4" />
              Запись
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-200px)] overflow-x-auto pb-4">
          {STAGES.map((stage) => (
            <div key={stage.id} className="flex flex-col h-full bg-slate-50/50 rounded-xl border border-slate-200/60 p-4">
              <div className="flex items-center justify-between mb-4 px-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-slate-900">{stage.label}</h3>
                  <Badge variant="secondary" className="bg-white border-slate-200">
                    {getClientsByStage(stage.id).length}
                  </Badge>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-slate-200">
                {getClientsByStage(stage.id).map((client) => (
                  <Card key={client.id} className="shadow-sm hover:shadow-md transition-shadow cursor-pointer border-slate-200" onClick={() => setLocation(`/patients/${client.id}`)}>
                    <CardContent className="p-4 space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-9 w-9 border border-slate-100">
                            <AvatarImage src={client.avatar || undefined} />
                            <AvatarFallback>{client.fullName[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-sm text-slate-900 leading-none mb-1">{client.fullName}</p>
                            <p className="text-xs text-slate-500">{client.email}</p>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="bg-slate-50 p-2 rounded border border-slate-100 flex items-center gap-2 text-slate-600">
                          <Phone className="h-3 w-3" />
                          <span className="truncate">{client.phone}</span>
                        </div>
                        <div className="bg-slate-50 p-2 rounded border border-slate-100 flex items-center gap-2 text-slate-600">
                           <Calendar className="h-3 w-3" />
                           <span>{client.lastVisit ? new Date(client.lastVisit).toLocaleDateString() : "-"}</span>
                        </div>
                      </div>
                      
                      {stage.id === "new_lead" && (
                         <Button size="sm" variant="outline" className="w-full text-xs h-8 border-[#0E8C8C] text-[#0E8C8C] hover:bg-[#0E8C8C]/5 hover:text-[#0E8C8C]">
                            Принять в работу
                         </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
                
                {getClientsByStage(stage.id).length === 0 && (
                   <div className="flex flex-col items-center justify-center h-32 text-slate-400 text-sm border-2 border-dashed border-slate-200 rounded-lg">
                      <Users className="h-8 w-8 mb-2 opacity-20" />
                      Нет клиентов
                   </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
