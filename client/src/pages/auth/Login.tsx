import { useState } from "react";
import { useLocation } from "wouter";
import { 
  ShieldCheck, 
  Stethoscope, 
  ArrowRight,
  ClipboardList,
  FlaskConical,
  Activity,
  ChevronRight,
  Eye,
  EyeOff
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Checkbox } from "@/components/ui/checkbox";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

export default function Login() {
  const [_, setLocation] = useLocation();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [agreed, setAgreed] = useState(false);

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

  const handleRegister = () => {
    if (!agreed) {
      toast({
        title: "Ошибка",
        description: "Необходимо согласиться с условиями",
        variant: "destructive"
      });
      return;
    }
    toast({
      title: "Регистрация",
      description: "Запрос на регистрацию отправлен",
    });
    setIsRegistering(false);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background font-sans">
      {/* Left side: Hero & Features */}
      <div className="hidden lg:flex flex-col justify-between p-12 bg-[#0E8C8C] text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl -ml-48 -mb-48" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center text-[#0E8C8C] shadow-lg">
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

      {/* Right side: Login/Register forms */}
      <div className="flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-[440px] space-y-8 animate-in fade-in slide-in-from-right-4 duration-700">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              {isRegistering ? "Регистрация" : "Добро пожаловать"}
            </h2>
            <p className="text-muted-foreground mt-2">
              {isRegistering ? "Заполните данные для создания аккаунта" : "Выберите способ входа в систему"}
            </p>
          </div>

          {!isRegistering ? (
            <>
              <div className="grid gap-4">
                <Button 
                  size="lg" 
                  className="h-20 justify-between text-left group px-6 bg-white hover:bg-white border-2 border-transparent hover:border-[#0E8C8C] shadow-sm hover:shadow-md transition-all text-slate-900"
                  onClick={() => handleLogin("specialist")}
                >
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-[#0E8C8C] group-hover:scale-110 transition-transform">
                      <Stethoscope className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="font-bold text-lg">Я Специалист</div>
                      <div className="text-xs text-muted-foreground font-medium">Вход для врачей и нутрициологов</div>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-[#0E8C8C]" />
                </Button>

                <Button 
                  size="lg" 
                  variant="outline"
                  className="h-20 justify-between text-left group px-6 bg-white hover:bg-white border-2 border-transparent hover:border-emerald-500 shadow-sm hover:shadow-md transition-all text-slate-900"
                  onClick={() => handleLogin("client")}
                >
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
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
                  <span className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-slate-50 px-2 text-muted-foreground font-semibold tracking-wider">или используйте email</span>
                </div>
              </div>

              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleLogin("specialist"); }}>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-700 font-medium">Email *</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="name@clinic.ru" 
                    className="bg-white border-slate-200 h-12 rounded-xl focus:ring-[#0E8C8C]"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" title="Пароль" className="text-slate-700 font-medium">Пароль *</Label>
                    <Button variant="link" size="sm" className="px-0 font-medium text-xs text-[#0E8C8C]">Забыли пароль?</Button>
                  </div>
                  <div className="relative">
                    <Input 
                      id="password" 
                      type={showPassword ? "text" : "password"} 
                      className="bg-white border-slate-200 h-12 rounded-xl pr-10 focus:ring-[#0E8C8C]"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button 
                      type="button" 
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                <Button type="submit" className="w-full h-12 rounded-xl font-bold bg-[#0E8C8C] hover:bg-[#0C7A7A] transition-colors shadow-lg shadow-[#0E8C8C]/20">
                  Войти в систему
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </>
          ) : (
            <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); handleRegister(); }}>
              <div className="space-y-2">
                <Label htmlFor="reg-email" className="text-slate-700 font-medium text-xs">Email *</Label>
                <Input 
                  id="reg-email" 
                  type="email" 
                  className="bg-white border-slate-200 h-14 rounded-xl"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="reg-password" className="text-slate-700 font-medium text-xs">Пароль *</Label>
                <div className="relative">
                  <Input 
                    id="reg-password" 
                    type={showPassword ? "text" : "password"} 
                    className="bg-white border-slate-200 h-14 rounded-xl pr-10"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-slate-700 font-medium text-xs">Имя *</Label>
                  <Input 
                    id="firstName" 
                    className="bg-white border-slate-200 h-14 rounded-xl"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-slate-700 font-medium text-xs">Фамилия *</Label>
                  <Input 
                    id="lastName" 
                    className="bg-white border-slate-200 h-14 rounded-xl"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-slate-700 font-medium text-xs block">Телефон *</Label>
                <div className="phone-input-container">
                  <PhoneInput
                    country={'ru'}
                    value={phone}
                    onChange={setPhone}
                    containerClass="!w-full !h-14 !rounded-xl overflow-hidden border border-slate-200 bg-white"
                    inputClass="!w-full !h-14 !bg-transparent !border-none !pl-14 !text-base !font-medium"
                    buttonClass="!bg-slate-100 !border-none !px-3"
                    dropdownClass="!bg-white !rounded-xl !shadow-xl !border-slate-100"
                  />
                </div>
              </div>

              <div className="flex items-start gap-3 py-2">
                <Checkbox 
                  id="terms" 
                  checked={agreed}
                  onCheckedChange={(checked) => setAgreed(checked as boolean)}
                  className="mt-1 border-slate-300 rounded"
                />
                <Label htmlFor="terms" className="text-sm text-slate-600 leading-relaxed font-normal cursor-pointer">
                  Я согласен с <span className="text-primary font-medium">условиями обслуживания</span> и <span className="text-primary font-medium">политикой конфиденциальности</span>.
                </Label>
              </div>

              <Button 
                type="submit" 
                className="w-full h-14 rounded-xl font-bold bg-[#A8CFFF] hover:bg-[#95BDED] text-[#0E8C8C] flex items-center justify-between px-6 group transition-all"
              >
                <span>Зарегистрироваться</span>
                <div className="h-8 w-8 rounded-lg bg-white/30 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                  <ChevronRight className="h-5 w-5" />
                </div>
              </Button>
            </form>
          )}

          <div className="flex flex-col items-center gap-4">
            <p className="text-sm text-muted-foreground font-medium">
              {isRegistering ? "Уже есть аккаунт?" : "Нет аккаунта?"}{" "}
              <Button 
                variant="link" 
                className="p-0 h-auto font-bold text-[#0E8C8C]"
                onClick={() => setIsRegistering(!isRegistering)}
              >
                {isRegistering ? "Войти" : "Зарегистрироваться"}
              </Button>
            </p>

            <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium">
              <a href="#" className="hover:text-slate-600 transition-colors">Поддержка</a>
              <span className="text-slate-200">• •</span>
              <a href="#" className="hover:text-slate-600 transition-colors">Условия и Политики</a>
              <span className="text-slate-200">•</span>
              <a href="#" className="hover:text-slate-600 transition-colors">Импринт</a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .phone-input-container .react-tel-input .flag-dropdown {
          background-color: #f1f5f9;
          border-right: 1px solid #e2e8f0;
          border-radius: 12px 0 0 12px;
        }
        .phone-input-container .react-tel-input .form-control {
          font-family: inherit;
        }
      `}</style>
    </div>
  );
}
