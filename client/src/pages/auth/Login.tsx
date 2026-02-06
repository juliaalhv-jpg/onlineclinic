import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Login() {
  const [_, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (role: "specialist" | "patient") => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (role === "specialist") {
        setLocation("/dashboard");
      } else {
        setLocation("/patient-dashboard");
      }
    }, 800);
  };

  return (
    <div className="min-h-screen w-full flex">
      {/* Left Side - Hero / Brand */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-primary to-emerald-600 relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 bg-white/10 pattern-dots" />
        
        <div className="relative z-10 max-w-lg text-white space-y-8">
          <div className="h-16 w-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
            <span className="text-4xl font-bold">+</span>
          </div>
          
          <h1 className="text-5xl font-bold leading-tight font-sans tracking-tight">
            Будущее <br />
            <span className="text-emerald-100">Интегративной</span> <br />
            Медицины
          </h1>
          
          <p className="text-lg text-emerald-50/90 font-light leading-relaxed">
            Платформа для ведения пациентов, управления протоколами и мониторинга здоровья в режиме реального времени.
          </p>

          <div className="space-y-4 pt-8">
            <div className="flex items-center gap-3 text-emerald-50">
              <CheckCircle2 className="h-5 w-5 text-emerald-200" />
              <span>Умное управление протоколами</span>
            </div>
            <div className="flex items-center gap-3 text-emerald-50">
              <CheckCircle2 className="h-5 w-5 text-emerald-200" />
              <span>Интеграция с лабораториями</span>
            </div>
            <div className="flex items-center gap-3 text-emerald-50">
              <CheckCircle2 className="h-5 w-5 text-emerald-200" />
              <span>Контроль комплаенса пациентов</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center bg-background p-8">
        <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-right-8 duration-700">
          <div className="text-center lg:text-left space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">Добро пожаловать</h2>
            <p className="text-muted-foreground">Войдите в систему для начала работы</p>
          </div>

          <Tabs defaultValue="specialist" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="specialist">Специалист</TabsTrigger>
              <TabsTrigger value="patient">Пациент</TabsTrigger>
            </TabsList>

            <TabsContent value="specialist">
              <Card className="border-none shadow-none bg-transparent p-0">
                <CardContent className="space-y-4 p-0">
                  <div className="space-y-2">
                    <Label htmlFor="email-spec">Email или Логин</Label>
                    <Input id="email-spec" placeholder="doctor@clinic.ru" defaultValue="elena.sokolova@clinic.ru" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password-spec">Пароль</Label>
                    <Input id="password-spec" type="password" placeholder="••••••••" />
                  </div>
                  <Button 
                    className="w-full mt-6 h-11 text-base shadow-lg shadow-primary/20 transition-all hover:shadow-primary/40" 
                    onClick={() => handleLogin("specialist")}
                    disabled={isLoading}
                  >
                    {isLoading ? "Вход..." : "Войти как Специалист"}
                    {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="patient">
              <Card className="border-none shadow-none bg-transparent p-0">
                <CardContent className="space-y-4 p-0">
                  <div className="space-y-2">
                    <Label htmlFor="email-pat">Email</Label>
                    <Input id="email-pat" placeholder="patient@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password-pat">Пароль</Label>
                    <Input id="password-pat" type="password" placeholder="••••••••" />
                  </div>
                  <Button 
                    className="w-full mt-6 h-11 text-base" 
                    variant="default"
                    onClick={() => handleLogin("patient")}
                    disabled={isLoading}
                  >
                    {isLoading ? "Вход..." : "Войти как Пациент"}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="text-center text-sm text-muted-foreground pt-4">
            Нет аккаунта?{" "}
            <a href="#" className="font-medium text-primary hover:text-primary/80 underline-offset-4 hover:underline">
              Зарегистрироваться
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
