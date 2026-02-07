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
  EyeOff,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/hooks/use-auth";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

export default function Login() {
  const [_, setLocation] = useLocation();
  const { toast } = useToast();
  const { login, register } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registerRole, setRegisterRole] = useState<"specialist" | "patient">("patient");

  const handleEmailLogin = async () => {
    if (!email || !password) {
      toast({
        title: "Ошибка",
        description: "Введите email и пароль",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const user = await login(email, password);
      toast({
        title: "Вход выполнен",
        description: `Добро пожаловать, ${user.name}!`,
      });
      if (user.role === "patient") {
        setLocation("/dashboard/client");
      } else {
        setLocation("/dashboard");
      }
    } catch (error: any) {
      toast({
        title: "Ошибка входа",
        description: error.message?.includes("401") ? "Неверный email или пароль" : "Произошла ошибка. Попробуйте снова.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRegister = async () => {
    if (!agreed) {
      toast({
        title: "Ошибка",
        description: "Необходимо согласиться с условиями",
        variant: "destructive"
      });
      return;
    }

    if (!email || !password || !firstName || !lastName) {
      toast({
        title: "Ошибка",
        description: "Заполните все обязательные поля",
        variant: "destructive"
      });
      return;
    }

    if (password.length < 6) {
      toast({
        title: "Ошибка",
        description: "Пароль должен содержать минимум 6 символов",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const user = await register({
        username: email,
        password,
        name: `${firstName} ${lastName}`,
        email,
        role: registerRole,
      });
      toast({
        title: "Регистрация успешна",
        description: `Добро пожаловать, ${user.name}!`,
      });
      if (user.role === "patient") {
        setLocation("/dashboard/client");
      } else {
        setLocation("/dashboard");
      }
    } catch (error: any) {
      toast({
        title: "Ошибка регистрации",
        description: error.message?.includes("409") ? "Пользователь с таким email уже существует" : "Произошла ошибка. Попробуйте снова.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background font-sans">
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
          &copy; 2026 Online CLINIC. Все права защищены.
        </div>
      </div>

      <div className="flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-[440px] space-y-8 animate-in fade-in slide-in-from-right-4 duration-700">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              {isRegistering ? "Регистрация" : "Вход в систему"}
            </h2>
            <p className="text-muted-foreground mt-2">
              {isRegistering ? "Заполните данные для создания аккаунта" : "Войдите с помощью email и пароля"}
            </p>
          </div>

          {!isRegistering ? (
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleEmailLogin(); }}>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-700 font-medium">Email *</Label>
                <Input 
                  id="email" 
                  type="text" 
                  placeholder="name@clinic.ru" 
                  className="bg-white border-slate-200 h-12 rounded-xl focus:ring-[#0E8C8C]"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  data-testid="input-email"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-slate-700 font-medium">Пароль *</Label>
                </div>
                <div className="relative">
                  <Input 
                    id="password" 
                    type={showPassword ? "text" : "password"} 
                    className="bg-white border-slate-200 h-12 rounded-xl pr-10 focus:ring-[#0E8C8C]"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    data-testid="input-password"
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
              <Button 
                type="submit" 
                className="w-full h-12 rounded-xl font-bold bg-[#0E8C8C] hover:bg-[#0C7A7A] transition-colors shadow-lg shadow-[#0E8C8C]/20"
                disabled={isSubmitting}
                data-testid="button-login"
              >
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : null}
                {isSubmitting ? "Вход..." : "Войти в систему"}
                {!isSubmitting && <ArrowRight className="ml-2 h-4 w-4" />}
              </Button>

              <div className="mt-4 p-4 bg-white rounded-xl border border-slate-200">
                <p className="text-xs text-slate-500 font-medium mb-2">Тестовые аккаунты:</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2 bg-slate-50 rounded-lg">
                    <p className="font-semibold text-slate-700 flex items-center gap-1"><Stethoscope className="h-3 w-3" /> Специалист</p>
                    <p className="text-slate-500 mt-1">specialist / password</p>
                  </div>
                  <div className="p-2 bg-slate-50 rounded-lg">
                    <p className="font-semibold text-slate-700 flex items-center gap-1"><ShieldCheck className="h-3 w-3" /> Клиент</p>
                    <p className="text-slate-500 mt-1">client / password</p>
                  </div>
                </div>
              </div>
            </form>
          ) : (
            <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); handleRegister(); }}>
              <div className="space-y-2">
                <Label className="text-slate-700 font-medium text-xs">Тип аккаунта *</Label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRegisterRole("specialist")}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${
                      registerRole === "specialist" 
                        ? "border-[#0E8C8C] bg-[#0E8C8C]/5" 
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <Stethoscope className={`h-5 w-5 mb-1 ${registerRole === "specialist" ? "text-[#0E8C8C]" : "text-slate-400"}`} />
                    <p className="text-sm font-semibold">Специалист</p>
                    <p className="text-[10px] text-slate-500">Врач / Нутрициолог</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRegisterRole("patient")}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${
                      registerRole === "patient" 
                        ? "border-emerald-500 bg-emerald-50" 
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <ShieldCheck className={`h-5 w-5 mb-1 ${registerRole === "patient" ? "text-emerald-600" : "text-slate-400"}`} />
                    <p className="text-sm font-semibold">Клиент</p>
                    <p className="text-[10px] text-slate-500">Пациент</p>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reg-email" className="text-slate-700 font-medium text-xs">Email *</Label>
                <Input 
                  id="reg-email" 
                  type="email" 
                  className="bg-white border-slate-200 h-12 rounded-xl"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  data-testid="input-reg-email"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="reg-password" className="text-slate-700 font-medium text-xs">Пароль * (минимум 6 символов)</Label>
                <div className="relative">
                  <Input 
                    id="reg-password" 
                    type={showPassword ? "text" : "password"} 
                    className="bg-white border-slate-200 h-12 rounded-xl pr-10"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    data-testid="input-reg-password"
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
                    className="bg-white border-slate-200 h-12 rounded-xl"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                    data-testid="input-firstname"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-slate-700 font-medium text-xs">Фамилия *</Label>
                  <Input 
                    id="lastName" 
                    className="bg-white border-slate-200 h-12 rounded-xl"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                    data-testid="input-lastname"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-slate-700 font-medium text-xs block">Телефон</Label>
                <div className="phone-input-container">
                  <PhoneInput
                    country={'ru'}
                    value={phone}
                    onChange={setPhone}
                    containerClass="!w-full !h-12 !rounded-xl overflow-hidden border border-slate-200 bg-white"
                    inputClass="!w-full !h-12 !bg-transparent !border-none !pl-14 !text-base !font-medium"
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
                  data-testid="checkbox-terms"
                />
                <Label htmlFor="terms" className="text-sm text-slate-600 leading-relaxed font-normal cursor-pointer">
                  Я согласен с <span className="text-primary font-medium">условиями обслуживания</span> и <span className="text-primary font-medium">политикой конфиденциальности</span>.
                </Label>
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 rounded-xl font-bold bg-[#0E8C8C] hover:bg-[#0C7A7A] transition-colors shadow-lg shadow-[#0E8C8C]/20"
                disabled={isSubmitting}
                data-testid="button-register"
              >
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : null}
                {isSubmitting ? "Регистрация..." : "Зарегистрироваться"}
                {!isSubmitting && <ChevronRight className="ml-2 h-4 w-4" />}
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
              <span className="text-slate-200">&bull; &bull;</span>
              <a href="#" className="hover:text-slate-600 transition-colors">Условия и Политики</a>
              <span className="text-slate-200">&bull;</span>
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
