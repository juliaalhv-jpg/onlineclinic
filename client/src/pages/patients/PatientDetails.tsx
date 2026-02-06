import { useParams } from "wouter";
import { 
  ArrowLeft, 
  Calendar as CalendarIcon, 
  Mail, 
  Phone, 
  MapPin, 
  FileText, 
  Pill, 
  Activity, 
  MessageSquare,
  ClipboardCheck,
  Plus,
  ClipboardList,
  BookOpen,
  FileSearch,
  CheckCircle2
} from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { MOCK_PATIENTS, MOCK_PROTOCOLS } from "@/lib/mockData";
import { Link, useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

export default function PatientDetails() {
  const { id } = useParams();
  const [_, setLocation] = useLocation();
  const { toast } = useToast();
  const patient = MOCK_PATIENTS.find(p => p.id === id) || MOCK_PATIENTS[0];
  const activeProtocol = MOCK_PROTOCOLS.find(p => p.patientId === patient.id);

  const handleAction = (label: string, route?: string) => {
    if (route) {
      setLocation(route);
    } else {
      toast({
        title: "Действие: " + label,
        description: "Функционал в разработке для данного прототипа.",
      });
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6 animate-in fade-in duration-500">
        
        {/* Header / Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Link href="/patients">
            <a className="hover:text-primary flex items-center gap-1">
              <ArrowLeft className="h-4 w-4" />
              Все пациенты
            </a>
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium">{patient.fullName}</span>
        </div>

        {/* Profile Card */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          <Card className="w-full lg:w-80 shrink-0">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <Avatar className="h-24 w-24 mb-4 border-4 border-muted/20">
                  <AvatarImage src={patient.avatar} />
                  <AvatarFallback className="text-2xl">{patient.fullName[0]}</AvatarFallback>
                </Avatar>
                <h2 className="text-xl font-bold">{patient.fullName}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline">{patient.age} лет</Badge>
                  <Badge variant="secondary" className="capitalize">{patient.gender === 'male' ? 'Мужской' : 'Женский'}</Badge>
                </div>
                
                <div className="mt-6 w-full space-y-3 text-left">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span className="truncate">{patient.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>+7 (999) 000-00-00</span>
                  </div>
                </div>

                {/* QUICK ACTIONS - MANDATORY CLICKABLE */}
                <div className="mt-8 w-full space-y-2">
                  <p className="text-xs font-semibold text-muted-foreground uppercase text-left mb-3">Быстрые действия</p>
                  <Button 
                    variant="outline" className="w-full justify-start h-10 hover:bg-primary/5 hover:text-primary transition-colors"
                    onClick={() => handleAction("Добавить анализ")}
                  >
                    <FileSearch className="mr-2 h-4 w-4 text-blue-500" />
                    Добавить анализ
                  </Button>
                  <Button 
                    variant="outline" className="w-full justify-start h-10 hover:bg-primary/5 hover:text-primary transition-colors"
                    onClick={() => handleAction("Протокол", "/protocols")}
                  >
                    <ClipboardList className="mr-2 h-4 w-4 text-emerald-500" />
                    Протокол
                  </Button>
                  <Button 
                    variant="outline" className="w-full justify-start h-10 hover:bg-primary/5 hover:text-primary transition-colors"
                    onClick={() => handleAction("Консультация")}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4 text-orange-500" />
                    Консультация
                  </Button>
                  <Button 
                    variant="outline" className="w-full justify-start h-10 hover:bg-primary/5 hover:text-primary transition-colors"
                    onClick={() => handleAction("Анкета")}
                  >
                    <CheckCircle2 className="mr-2 h-4 w-4 text-purple-500" />
                    Анкета
                  </Button>
                  <Button 
                    variant="outline" className="w-full justify-start h-10 hover:bg-primary/5 hover:text-primary transition-colors"
                    onClick={() => handleAction("Урок")}
                  >
                    <BookOpen className="mr-2 h-4 w-4 text-cyan-500" />
                    Урок
                  </Button>
                </div>

                <div className="mt-6 w-full pt-6 border-t">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Комплаенс</span>
                    <span className={`text-sm font-bold ${
                      patient.compliance > 80 ? "text-emerald-600" : "text-amber-600"
                    }`}>{patient.compliance}%</span>
                  </div>
                  <Progress value={patient.compliance} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Main Tabs Area */}
          <div className="flex-1 w-full min-w-0">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="w-full justify-start h-12 bg-background border-b rounded-none p-0 gap-6 overflow-x-auto scrollbar-hide">
                {["overview", "profile", "notes", "labs", "protocols", "timeline", "chat"].map((tab) => (
                  <TabsTrigger 
                    key={tab}
                    value={tab} 
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none px-0 py-3 uppercase text-[10px] font-bold tracking-wider"
                  >
                    {tab === 'overview' ? 'Синопсис' : 
                     tab === 'profile' ? 'Профиль' :
                     tab === 'notes' ? 'Примечания' :
                     tab === 'labs' ? 'Анализы' :
                     tab === 'protocols' ? 'Протоколы' :
                     tab === 'timeline' ? 'Таймлайн' : 'Чат'}
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="overview" className="mt-6 space-y-6">
                <Card className="border-l-4 border-l-primary">
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div className="space-y-1">
                        <CardTitle className="text-lg">Активный протокол</CardTitle>
                        <CardDescription>
                          {activeProtocol ? activeProtocol.title : "Нет активного протокола"}
                        </CardDescription>
                      </div>
                      {activeProtocol ? (
                        <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">Активен</Badge>
                      ) : (
                        <Button size="sm" onClick={() => setLocation("/protocols")}>Создать</Button>
                      )}
                    </div>
                  </CardHeader>
                  {activeProtocol && (
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <h4 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                            <Pill className="h-4 w-4" /> БАДы и Препараты
                          </h4>
                          <ul className="text-sm space-y-1">
                            {activeProtocol.items.filter(i => i.type === 'supplement').map(item => (
                              <li key={item.id} className="flex justify-between py-1 border-b border-dashed last:border-0">
                                <span>{item.name}</span>
                                <span className="text-muted-foreground">{item.dosage}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="space-y-2">
                          <h4 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                            <Activity className="h-4 w-4" /> Образ жизни
                          </h4>
                          <ul className="text-sm space-y-1">
                            {activeProtocol.items.filter(i => i.type === 'lifestyle' || i.type === 'diet').map(item => (
                              <li key={item.id} className="flex justify-between py-1 border-b border-dashed last:border-0">
                                <span>{item.name}</span>
                                <span className="text-muted-foreground text-xs">{item.notes}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  )}
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">Клинические метки</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {patient.diagnosis.map((d, i) => (
                          <Badge key={i} variant="secondary" className="px-3 py-1 font-normal text-sm">
                            {d}
                          </Badge>
                        ))}
                        <Button variant="outline" size="sm" className="h-7 border-dashed">
                          <Plus className="mr-1 h-3 w-3" /> Добавить
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="profile" className="mt-6">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle>Личные данные</CardTitle>
                      <Button variant="outline" size="sm">Редактировать</Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground uppercase">ФИО</p>
                          <p className="text-sm font-medium">{patient.fullName}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground uppercase">Дата рождения</p>
                          <p className="text-sm font-medium">12.05.1990 (34 года)</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground uppercase">Телефон</p>
                          <p className="text-sm font-medium">+7 (999) 000-00-00</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground uppercase">Город</p>
                          <p className="text-sm font-medium">Москва</p>
                        </div>
                     </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Other tabs with minimal content for protocol requirements */}
              <TabsContent value="notes" className="mt-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Заметки и примечания</CardTitle>
                    <Button size="sm"><Plus className="mr-2 h-4 w-4" /> Добавить</Button>
                  </CardHeader>
                  <CardContent>
                    <div className="p-12 text-center text-muted-foreground border-2 border-dashed rounded-lg">
                       Заметок пока нет
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="labs" className="mt-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Анализы</CardTitle>
                    <div className="flex gap-2">
                       <Button variant="outline" size="sm">Импорт Excel</Button>
                       <Button size="sm"><Plus className="mr-2 h-4 w-4" /> Добавить</Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="p-12 text-center text-muted-foreground border-2 border-dashed rounded-lg">
                       Анализов пока нет
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
