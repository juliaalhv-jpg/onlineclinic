import { useState } from "react";
import { useLocation } from "wouter";
import { 
  ShieldCheck, 
  Stethoscope, 
  ArrowRight,
  ClipboardList,
  FlaskConical,
  Activity,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const [_, setLocation] = useLocation();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (role: "specialist" | "client") => {
    toast({
      title: "Вход выполнен",
      description: `Вы вошли как ${role === "specialist" ? "Специалист" : "Клиент"}`,
    });
    
    if (role === "specialist") {
      setLocation("/dashboard");
    } else {
      setLocation("/patient-dashboard");
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background font-sans">
      {/* Left side: Hero & Features */}
      <div className="hidden lg:flex flex-col justify-between p-12 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl -ml-48 -mb-48" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center text-primary shadow-lg">
              <span className="text-2xl font-bold">+</span>
            </div>
            <span className="text-2xl font-bold tracking-tight">Онлайн КЛИНИКА</span>
          </div>

          <div className="space-y-6 max-w-lg">
            <h1 className="text-5xl font-extrabold leading-tight tracking-tighter">
              Будущее<br />
              Интегративной<br />
              Медицины
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed font-medium">
              Платформа для ведения клиентов, управления протоколами и мониторинга здоровья в режиме реального времени.
            </p>
          </div>

          <div className="mt-16 space-y-8">
            <div className="flex items-center gap-4 group">
              <div className="h-12 w-12 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <ClipboardList className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Умное управление протоколами</h3>
                <p className="text-sm text-primary-foreground/60">Создавайте персональные программы оздоровления в пару кликов</p>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="h-12 w-12 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <FlaskConical className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Интеграция с лабораториями</h3>
                <p className="text-sm text-primary-foreground/60">Автоматический анализ и визуализация биомаркеров</p>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="h-12 w-12 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Контроль выполнения рекомендаций</h3>
                <p className="text-sm text-primary-foreground/60">Отслеживание комплаенса и состояния клиента 24/7</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-sm text-primary-foreground/40 font-medium">
          © 2026 Online CLINIC. Все права защищены.
        </div>
      </div>

      {/* Right side: Login forms */}
      <div className="flex items-center justify-center p-8 bg-muted/30">
        <div className="w-full max-w-[440px] space-y-8 animate-in fade-in slide-in-from-right-4 duration-700">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">Добро пожаловать</h2>
            <p className="text-muted-foreground mt-2">Выберите способ входа в систему</p>
          </div>

          <div className="grid gap-4">
            <Button 
              size="lg" 
              className="h-20 justify-between text-left group px-6 bg-white hover:bg-white border-2 border-transparent hover:border-primary shadow-sm hover:shadow-md transition-all text-foreground"
              onClick={() => handleLogin("specialist")}
            >
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Stethoscope className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-bold text-lg">Я Специалист</div>
                  <div className="text-xs text-muted-foreground font-medium">Вход для врачей и нутрициологов</div>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary" />
            </Button>

            <Button 
              size="lg" 
              variant="outline"
              className="h-20 justify-between text-left group px-6 bg-white hover:bg-white border-2 border-transparent hover:border-emerald-500 shadow-sm hover:shadow-md transition-all text-foreground"
              onClick={() => handleLogin("client")}
            >
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-bold text-lg">Я Клиент</div>
                  <div className="text-xs text-muted-foreground font-medium">Доступ к вашему плану оздоровления</div>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-emerald-500" />
            </Button>
          </div>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-muted px-2 text-muted-foreground font-semibold tracking-wider">или используйте email</span>
            </div>
          </div>

          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleLogin("specialist"); }}>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="name@clinic.ru" 
                className="bg-white"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Пароль</Label>
                <Button variant="link" size="sm" className="px-0 font-medium text-xs">Забыли пароль?</Button>
              </div>
              <Input 
                id="password" 
                type="password" 
                className="bg-white"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full h-11 font-bold shadow-lg shadow-primary/20">
              Войти в систему
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground font-medium">
            Нет аккаунта? <Button variant="link" className="p-0 h-auto font-bold text-primary">Зарегистрироваться</Button>
          </p>
        </div>
      </div>
    </div>
  );
}
