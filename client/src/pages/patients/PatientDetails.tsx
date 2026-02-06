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
  Plus
} from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { MOCK_PATIENTS, MOCK_PROTOCOLS } from "@/lib/mockData";
import { Link } from "wouter";

export default function PatientDetails() {
  const { id } = useParams();
  const patient = MOCK_PATIENTS.find(p => p.id === id) || MOCK_PATIENTS[0];
  const activeProtocol = MOCK_PROTOCOLS.find(p => p.patientId === patient.id);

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
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <Card className="w-full md:w-80 shrink-0">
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
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>Москва, РФ</span>
                  </div>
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

                <Button className="w-full mt-6" variant="outline">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Написать сообщение
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Main Tabs Area */}
          <div className="flex-1 w-full min-w-0">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="w-full justify-start h-12 bg-background border-b rounded-none p-0 gap-6">
                <TabsTrigger 
                  value="overview" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none px-0 py-3"
                >
                  Обзор
                </TabsTrigger>
                <TabsTrigger 
                  value="protocols" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none px-0 py-3"
                >
                  Протоколы
                </TabsTrigger>
                <TabsTrigger 
                  value="labs" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none px-0 py-3"
                >
                  Анализы
                </TabsTrigger>
                <TabsTrigger 
                  value="notes" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none px-0 py-3"
                >
                  Заметки
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-6 space-y-6">
                {/* Active Protocol Summary */}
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
                        <Button size="sm">Создать</Button>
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

                {/* Clinical Notes / Alerts */}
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

                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">Следующий визит</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded bg-primary/10 flex items-center justify-center text-primary">
                          <CalendarIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-medium">24 Февраля, 2024</p>
                          <p className="text-sm text-muted-foreground">10:00 - Видеоконсультация</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="protocols">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between">
                      <CardTitle>История протоколов</CardTitle>
                      <Button>
                        <Plus className="mr-2 h-4 w-4" /> Новый протокол
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {MOCK_PROTOCOLS.filter(p => p.patientId === patient.id).map(p => (
                        <div key={p.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                              <ClipboardCheck className="h-5 w-5" />
                            </div>
                            <div>
                              <p className="font-medium">{p.title}</p>
                              <p className="text-xs text-muted-foreground">Создан: {p.createdAt}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <Badge variant="outline" className="text-emerald-600 border-emerald-200 bg-emerald-50">
                              Активен
                            </Badge>
                            <Button variant="ghost" size="sm">Просмотр</Button>
                          </div>
                        </div>
                      ))}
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
