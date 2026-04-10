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
  Loader2,
  SmartphoneIcon,
  MailIcon,
  RefreshCw,
  KeyRound
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/hooks/use-auth";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

type Step = "login" | "register" | "verify2fa";

export default function Login() {
  const [_, setLocation] = useLocation();
  const { toast } = useToast();
  const { login, verifyOtp, register } = useAuth();

  const [step, setStep] = useState<Step>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [registerRole, setRegisterRole] = useState<"specialist" | "patient">("patient");

  const [agreedTerms, setAgreedTerms] = useState(false);
  const [agreedPD, setAgreedPD] = useState(false);
  const [agreedMarketing, setAgreedMarketing] = useState(false);

  const [otpCode, setOtpCode] = useState("");
  const [demoCode, setDemoCode] = useState("");
  const [pendingUser, setPendingUser] = useState<{ name: string; role: string } | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);

  const redirectAfterAuth = (role: string) => {
    if (role === "patient") {
      setLocation("/dashboard/client");
    } else {
      setLocation("/dashboard");
    }
  };

  const handleLogin = async () => {
    if (!email || !password) {
      toast({ title: "Ошибка", description: "Введите email и пароль", variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    try {
      const result = await login(email, password);
      if (result.requires2FA) {
        setDemoCode(result.demoCode);
        setPendingUser({ name: result.user.name, role: result.user.role });
        setStep("verify2fa");
        toast({
          title: "Код подтверждения отправлен",
          description: `Код отправлен на телефон и email. Действителен 5 минут.`,
        });
      }
    } catch (error: any) {
      toast({
        title: "Ошибка входа",
        description: error.message?.includes("Неверный") ? error.message : "Произошла ошибка. Попробуйте снова.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otpCode || otpCode.length !== 6) {
      toast({ title: "Ошибка", description: "Введите 6-значный код", variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    try {
      const user = await verifyOtp(otpCode);
      toast({ title: "Вход выполнен", description: `Добро пожаловать, ${user.name}!` });
      redirectAfterAuth(user.role);
    } catch (error: any) {
      toast({ title: "Ошибка", description: error.message || "Неверный код", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendOtp = async () => {
    setIsResending(true);
    try {
      const res = await fetch("/api/auth/resend-otp", { method: "POST", credentials: "include" });
      const data = await res.json();
      if (res.ok) {
        setDemoCode(data.demoCode);
        setOtpCode("");
        toast({ title: "Код отправлен повторно", description: "Новый код отправлен на телефон и email." });
      } else {
        toast({ title: "Ошибка", description: data.message, variant: "destructive" });
      }
    } catch {
      toast({ title: "Ошибка", description: "Не удалось отправить код", variant: "destructive" });
    } finally {
      setIsResending(false);
    }
  };

  const handleRegister = async () => {
    if (!agreedTerms || !agreedPD) {
      toast({ title: "Ошибка", description: "Необходимо принять обязательные согласия", variant: "destructive" });
      return;
    }
    if (!email || !password || !firstName || !lastName) {
      toast({ title: "Ошибка", description: "Заполните все обязательные поля", variant: "destructive" });
      return;
    }
    if (password.length < 6) {
      toast({ title: "Ошибка", description: "Пароль должен содержать минимум 6 символов", variant: "destructive" });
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
      toast({ title: "Регистрация успешна", description: `Добро пожаловать, ${user.name}!` });
      redirectAfterAuth(user.role);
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
            {[
              { icon: ClipboardList, title: "Умное управление протоколами", desc: "Создавайте персональные программы оздоровления в пару кликов" },
              { icon: FlaskConical, title: "Интеграция с лабораториями", desc: "Автоматический анализ и визуализация биомаркеров" },
              { icon: Activity, title: "Контроль выполнения рекомендаций", desc: "Отслеживание комплаенса и состояния клиента 24/7" },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-4 group">
                <div className="h-12 w-12 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{title}</h3>
                  <p className="text-sm text-primary-foreground/60">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-sm text-primary-foreground/40 font-medium">
          &copy; 2026 Online CLINIC. Все права защищены.
        </div>
      </div>

      <div className="flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-[440px] space-y-8 animate-in fade-in slide-in-from-right-4 duration-700">

          {step === "verify2fa" ? (
            <>
              <div className="text-center">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-[#0E8C8C]/10 mb-4">
                  <KeyRound className="h-8 w-8 text-[#0E8C8C]" />
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">Подтверждение входа</h2>
                <p className="text-muted-foreground mt-2 text-sm">
                  Привет, <span className="font-semibold">{pendingUser?.name}</span>!<br/>
                  Введите код подтверждения, отправленный на ваш телефон и email.
                </p>
              </div>

              <div className="flex gap-3 p-3 rounded-xl bg-amber-50 border border-amber-200">
                <div className="flex flex-col gap-1.5 flex-1">
                  <div className="flex items-center gap-2 text-xs text-amber-700 font-medium">
                    <SmartphoneIcon className="h-3.5 w-3.5" /> Код отправлен на телефон
                  </div>
                  <div className="flex items-center gap-2 text-xs text-amber-700 font-medium">
                    <MailIcon className="h-3.5 w-3.5" /> Код отправлен на email
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
                <p className="text-xs text-blue-600 font-semibold mb-1">Демо-режим — ваш код:</p>
                <p className="text-3xl font-mono font-bold text-blue-800 tracking-widest text-center">{demoCode}</p>
                <p className="text-[10px] text-blue-400 text-center mt-1">В боевом режиме код придёт на телефон/email</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-slate-700 font-medium">Код подтверждения</Label>
                  <Input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="000000"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    className="bg-white border-slate-200 h-12 rounded-xl text-center text-2xl font-mono tracking-widest focus:ring-[#0E8C8C]"
                    autoComplete="one-time-code"
                    data-testid="input-otp"
                  />
                </div>

                <Button
                  onClick={handleVerifyOtp}
                  className="w-full h-12 rounded-xl font-bold bg-[#0E8C8C] hover:bg-[#0C7A7A] transition-colors shadow-lg shadow-[#0E8C8C]/20"
                  disabled={isSubmitting}
                  data-testid="button-verify-otp"
                >
                  {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                  {isSubmitting ? "Проверка..." : "Подтвердить"}
                  {!isSubmitting && <ArrowRight className="ml-2 h-4 w-4" />}
                </Button>

                <div className="flex items-center justify-between">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleResendOtp}
                    disabled={isResending}
                    className="text-slate-500 text-xs"
                    data-testid="button-resend-otp"
                  >
                    {isResending ? <Loader2 className="h-3 w-3 animate-spin mr-1" /> : <RefreshCw className="h-3 w-3 mr-1" />}
                    Отправить повторно
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => { setStep("login"); setOtpCode(""); setDemoCode(""); }}
                    className="text-slate-500 text-xs"
                  >
                    ← Назад
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="text-center lg:text-left">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                  {step === "register" ? "Регистрация" : "Вход в систему"}
                </h2>
                <p className="text-muted-foreground mt-2">
                  {step === "register" ? "Заполните данные для создания аккаунта" : "Войдите с помощью email и пароля"}
                </p>
              </div>

              {step === "login" ? (
                <form className="space-y-4" autoComplete="off" onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
                  <div className="space-y-2">
                    <Label htmlFor="login-email" className="text-slate-700 font-medium">Email *</Label>
                    <Input
                      id="login-email"
                      type="text"
                      placeholder="name@clinic.ru"
                      className="bg-white border-slate-200 h-12 rounded-xl focus:ring-[#0E8C8C]"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="username"
                      required
                      data-testid="input-email"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-password" className="text-slate-700 font-medium">Пароль *</Label>
                    <div className="relative">
                      <Input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        className="bg-white border-slate-200 h-12 rounded-xl pr-10 focus:ring-[#0E8C8C]"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                        required
                        data-testid="input-password"
                      />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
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
                    {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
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
                <form className="space-y-4" autoComplete="off" onSubmit={(e) => { e.preventDefault(); handleRegister(); }}>
                  <div className="space-y-2">
                    <Label className="text-slate-700 font-medium text-xs">Тип аккаунта *</Label>
                    <div className="grid grid-cols-2 gap-3">
                      <button type="button" onClick={() => setRegisterRole("specialist")} className={`p-3 rounded-xl border-2 text-left transition-all ${registerRole === "specialist" ? "border-[#0E8C8C] bg-[#0E8C8C]/5" : "border-slate-200 bg-white hover:border-slate-300"}`}>
                        <Stethoscope className={`h-5 w-5 mb-1 ${registerRole === "specialist" ? "text-[#0E8C8C]" : "text-slate-400"}`} />
                        <p className="text-sm font-semibold">Специалист</p>
                        <p className="text-[10px] text-slate-500">Врач / Нутрициолог</p>
                      </button>
                      <button type="button" onClick={() => setRegisterRole("patient")} className={`p-3 rounded-xl border-2 text-left transition-all ${registerRole === "patient" ? "border-emerald-500 bg-emerald-50" : "border-slate-200 bg-white hover:border-slate-300"}`}>
                        <ShieldCheck className={`h-5 w-5 mb-1 ${registerRole === "patient" ? "text-emerald-600" : "text-slate-400"}`} />
                        <p className="text-sm font-semibold">Клиент</p>
                        <p className="text-[10px] text-slate-500">Пациент</p>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reg-email" className="text-slate-700 font-medium text-xs">Email *</Label>
                    <Input id="reg-email" type="email" className="bg-white border-slate-200 h-12 rounded-xl" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="off" data-testid="input-reg-email" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reg-password" className="text-slate-700 font-medium text-xs">Пароль * (минимум 6 символов)</Label>
                    <div className="relative">
                      <Input id="reg-password" type={showPassword ? "text" : "password"} className="bg-white border-slate-200 h-12 rounded-xl pr-10" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} autoComplete="new-password" data-testid="input-reg-password" />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="reg-firstName" className="text-slate-700 font-medium text-xs">Имя *</Label>
                      <Input id="reg-firstName" className="bg-white border-slate-200 h-12 rounded-xl" value={firstName} onChange={(e) => setFirstName(e.target.value)} required autoComplete="off" data-testid="input-firstname" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="reg-lastName" className="text-slate-700 font-medium text-xs">Фамилия *</Label>
                      <Input id="reg-lastName" className="bg-white border-slate-200 h-12 rounded-xl" value={lastName} onChange={(e) => setLastName(e.target.value)} required autoComplete="off" data-testid="input-lastname" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-slate-700 font-medium text-xs block">Телефон</Label>
                    <div className="phone-input-container">
                      <PhoneInput country={'ru'} value={phone} onChange={setPhone} containerClass="!w-full !h-12 !rounded-xl overflow-hidden border border-slate-200 bg-white" inputClass="!w-full !h-12 !bg-transparent !border-none !pl-14 !text-base !font-medium" buttonClass="!bg-slate-100 !border-none !px-3" dropdownClass="!bg-white !rounded-xl !shadow-xl !border-slate-100" />
                    </div>
                  </div>

                  <div className="space-y-3 pt-1 border-t border-slate-100">
                    <div className="flex items-start gap-3 py-1">
                      <Checkbox id="agree-terms" checked={agreedTerms} onCheckedChange={(v) => setAgreedTerms(v as boolean)} className="mt-0.5 border-slate-300" data-testid="checkbox-terms" />
                      <Label htmlFor="agree-terms" className="text-xs text-slate-600 leading-relaxed font-normal cursor-pointer">
                        Я ознакомлен(а) и принимаю{" "}
                        <a href="/terms" target="_blank" rel="noopener noreferrer" className="text-[#0E8C8C] font-medium hover:underline">Пользовательское соглашение</a>{" "}
                        и{" "}
                        <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-[#0E8C8C] font-medium hover:underline">Политику обработки персональных данных</a>. <span className="text-red-500">*</span>
                      </Label>
                    </div>

                    <div className="flex items-start gap-3 py-1">
                      <Checkbox id="agree-pd" checked={agreedPD} onCheckedChange={(v) => setAgreedPD(v as boolean)} className="mt-0.5 border-slate-300" data-testid="checkbox-pd" />
                      <Label htmlFor="agree-pd" className="text-xs text-slate-600 leading-relaxed font-normal cursor-pointer">
                        Я даю согласие на обработку моих персональных данных в целях регистрации на сайте, создания и использования личного кабинета. <span className="text-red-500">*</span>
                      </Label>
                    </div>

                    <div className="flex items-start gap-3 py-1">
                      <Checkbox id="agree-marketing" checked={agreedMarketing} onCheckedChange={(v) => setAgreedMarketing(v as boolean)} className="mt-0.5 border-slate-300" data-testid="checkbox-marketing" />
                      <Label htmlFor="agree-marketing" className="text-xs text-slate-600 leading-relaxed font-normal cursor-pointer">
                        Я даю согласие на получение информационных и рекламных сообщений.
                      </Label>
                    </div>

                    <p className="text-[10px] text-slate-400">
                      Нажимая кнопку «Зарегистрироваться», вы подтверждаете достоверность указанных данных. <span className="text-red-500">*</span> — обязательно
                    </p>
                  </div>

                  <Button type="submit" className="w-full h-12 rounded-xl font-bold bg-[#0E8C8C] hover:bg-[#0C7A7A] transition-colors shadow-lg shadow-[#0E8C8C]/20" disabled={isSubmitting} data-testid="button-register">
                    {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                    {isSubmitting ? "Регистрация..." : "Зарегистрироваться"}
                    {!isSubmitting && <ChevronRight className="ml-2 h-4 w-4" />}
                  </Button>
                </form>
              )}

              <div className="flex flex-col items-center gap-4">
                <p className="text-sm text-muted-foreground font-medium">
                  {step === "register" ? "Уже есть аккаунт?" : "Нет аккаунта?"}{" "}
                  <Button variant="link" className="p-0 h-auto font-bold text-[#0E8C8C]" onClick={() => { setStep(step === "register" ? "login" : "register"); }}>
                    {step === "register" ? "Войти" : "Зарегистрироваться"}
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
            </>
          )}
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
