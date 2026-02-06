import { 
  Users, 
  Activity, 
  FileCheck, 
  AlertTriangle, 
  Plus, 
  Search,
  ArrowUpRight,
  Clock,
  CalendarDays
} from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { DASHBOARD_STATS, MOCK_PATIENTS } from "@/lib/mockData";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function SpecialistDashboard() {
  return (
    <MainLayout>
      <div className="space-y-8">
        
        {/* Welcome & Actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Обзор</h1>
            <p className="text-muted-foreground mt-1">Доброе утро, Елена. Вот сводка по вашим пациентам.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button className="shadow-md shadow-primary/20">
              <Plus className="mr-2 h-4 w-4" />
              Добавить пациента
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Активные пациенты</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{DASHBOARD_STATS.activePatients}</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center">
                <span className="text-emerald-600 flex items-center mr-1">
                  <ArrowUpRight className="h-3 w-3 mr-0.5" /> +2
                </span>
                с прошлой недели
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Новые анкеты</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{DASHBOARD_STATS.newConsultations}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Требуют проверки
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Анализы</CardTitle>
              <FileCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{DASHBOARD_STATS.pendingAnalyses}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Загружено за 24 часа
              </p>
            </CardContent>
          </Card>

          <Card className="bg-destructive/5 border-destructive/20 hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-destructive">Низкий комплаенс</CardTitle>
              <AlertTriangle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">{DASHBOARD_STATS.lowCompliance}</div>
              <p className="text-xs text-destructive/80 mt-1">
                Пациенты в зоне риска
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Area: Patients & Schedule */}
        <div className="grid gap-8 md:grid-cols-7">
          
          {/* Recent Patients Table */}
          <Card className="col-span-4 shadow-sm">
            <CardHeader className="px-6 py-5">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Пациенты</CardTitle>
                  <CardDescription>Последняя активность</CardDescription>
                </div>
                <Button variant="outline" size="sm" className="h-8">
                  Показать всех
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-0 divide-y">
                {MOCK_PATIENTS.map((patient) => (
                  <div key={patient.id} className="flex items-center justify-between p-4 px-6 hover:bg-muted/30 transition-colors group cursor-pointer">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-9 w-9 border-2 border-background shadow-sm">
                        <AvatarImage src={patient.avatar} />
                        <AvatarFallback>{patient.fullName[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium leading-none group-hover:text-primary transition-colors">
                          {patient.fullName}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {patient.diagnosis.join(", ")}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right hidden sm:block">
                        <p className="text-xs font-medium text-foreground">Комплаенс</p>
                        <p className={`text-xs ${
                          patient.compliance > 80 ? "text-emerald-600" : 
                          patient.compliance < 50 ? "text-destructive" : "text-amber-600"
                        }`}>
                          {patient.compliance}%
                        </p>
                      </div>
                      <Badge variant={patient.status === 'new' ? 'default' : 'secondary'} className="rounded-full">
                        {patient.status === 'new' ? 'Новый' : 'Активен'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Side Widgets */}
          <div className="col-span-3 space-y-6">
            
            {/* Quick Actions Card */}
            <Card className="bg-primary text-primary-foreground border-none shadow-lg shadow-primary/20">
              <CardHeader>
                <CardTitle className="text-lg">Быстрый старт</CardTitle>
                <CardDescription className="text-primary-foreground/80">Создайте новый протокол за пару минут</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-2">
                <Button variant="secondary" className="w-full justify-start text-primary font-semibold hover:bg-white/90">
                  <Plus className="mr-2 h-4 w-4" /> Создать протокол
                </Button>
                <Button variant="outline" className="w-full justify-start border-primary-foreground/20 hover:bg-primary-foreground/10 text-primary-foreground">
                  <FileCheck className="mr-2 h-4 w-4" /> Назначить чекап
                </Button>
              </CardContent>
            </Card>

            {/* Upcoming Consultations */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-muted-foreground" />
                  На сегодня
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="flex items-start gap-4 p-3 rounded-lg border bg-muted/20">
                  <div className="flex flex-col items-center justify-center min-w-[3rem] p-1.5 bg-background rounded border text-center">
                    <span className="text-xs font-medium text-muted-foreground">ФЕВ</span>
                    <span className="text-lg font-bold">06</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Консультация (Первичная)</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Мария Петрова • 14:00</p>
                    <Badge variant="outline" className="mt-2 text-[10px] h-5 px-1.5 font-normal bg-blue-50 text-blue-700 border-blue-200">
                      Видеозвонок
                    </Badge>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-3 rounded-lg border bg-muted/20">
                  <div className="flex flex-col items-center justify-center min-w-[3rem] p-1.5 bg-background rounded border text-center">
                    <span className="text-xs font-medium text-muted-foreground">ФЕВ</span>
                    <span className="text-lg font-bold">06</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Разбор анализов</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Сергей Смирнов • 16:30</p>
                    <Badge variant="outline" className="mt-2 text-[10px] h-5 px-1.5 font-normal">
                      Офлайн
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

          </div>
        </div>
      </div>
    </MainLayout>
  );
}
