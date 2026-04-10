import { useState } from "react";
import { useLocation } from "wouter";
import { 
  ChevronLeft, 
  CheckCircle2, 
  ShieldCheck, 
  FileSignature, 
  Lock,
  Loader2,
  SmartphoneIcon,
  RefreshCw,
  AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface SignStatus {
  contract?: boolean;
  disclaimer?: boolean;
  [key: string]: boolean | undefined;
}

export default function LegalPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const qc = useQueryClient();

  const [isSmsModalOpen, setIsSmsModalOpen] = useState(false);
  const [smsCode, setSmsCode] = useState("");
  const [signingType, setSigningType] = useState<"contract" | "disclaimer" | null>(null);
  const [signInfo, setSignInfo] = useState<{ smsSent: boolean; phone: string | null; demoCode: string } | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);

  const { data: signStatus = {}, isLoading } = useQuery<SignStatus>({
    queryKey: ["/api/legal/status"],
  });

  const contractSigned = signStatus.contract === true;
  const disclaimerSigned = signStatus.disclaimer === true;

  const initiateSigning = async (type: "contract" | "disclaimer") => {
    setSigningType(type);
    setSmsCode("");
    setSignInfo(null);
    try {
      const res = await apiRequest("POST", "/api/legal/sign", { docType: type });
      const data = await res.json();
      setSignInfo(data);
      setIsSmsModalOpen(true);
      toast({
        title: "Код подтверждения отправлен",
        description: data.smsSent 
          ? `SMS отправлено на номер ${data.phone}` 
          : "Используйте код ниже (SMS-сервис не настроен)",
      });
    } catch {
      toast({ title: "Ошибка", description: "Не удалось инициировать подпись", variant: "destructive" });
    }
  };

  const handleResend = async () => {
    if (!signingType) return;
    setIsResending(true);
    try {
      const res = await apiRequest("POST", "/api/legal/sign", { docType: signingType });
      const data = await res.json();
      setSignInfo(data);
      setSmsCode("");
      toast({ title: "Код отправлен повторно" });
    } catch {
      toast({ title: "Ошибка", description: "Не удалось отправить код", variant: "destructive" });
    } finally {
      setIsResending(false);
    }
  };

  const handleConfirmCode = async () => {
    if (smsCode.length < 4) {
      toast({ variant: "destructive", title: "Ошибка", description: "Введите код из SMS" });
      return;
    }
    setIsVerifying(true);
    try {
      const res = await apiRequest("POST", "/api/legal/verify-sign", { code: smsCode });
      if (!res.ok) {
        const err = await res.json();
        toast({ title: "Ошибка", description: err.message || "Неверный код", variant: "destructive" });
        return;
      }
      await qc.invalidateQueries({ queryKey: ["/api/legal/status"] });
      toast({
        title: signingType === "contract" ? "Договор подписан ✓" : "Дисклеймер принят ✓",
        description: "Документ успешно подписан с сохранением даты и IP.",
      });
      setIsSmsModalOpen(false);
      setSmsCode("");
      setSigningType(null);
    } catch {
      toast({ title: "Ошибка", description: "Ошибка верификации кода", variant: "destructive" });
    } finally {
      setIsVerifying(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#0E8C8C]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="sticky top-0 z-10 bg-white border-b px-4 h-16 flex items-center justify-between shadow-sm">
        <Button variant="ghost" size="sm" onClick={() => setLocation("/dashboard/client")}>
          <ChevronLeft className="mr-1 h-5 w-5" />
          Назад в кабинет
        </Button>
        <span className="font-semibold text-slate-900">Юридические документы</span>
        <div className="w-20" />
      </header>

      <main className="max-w-3xl w-full mx-auto p-4 md:p-8 space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-slate-900">Подписание документов</h1>
          <p className="text-slate-500 text-sm">Для начала работы необходимо подписать юридические документы через SMS-подтверждение.</p>
        </div>

        {!contractSigned && !disclaimerSigned && (
          <Card className="border-amber-200 bg-amber-50">
            <CardContent className="p-4 flex gap-3 items-start">
              <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-sm text-amber-800">Пожалуйста, подпишите оба документа для полноценного доступа к платформе.</p>
            </CardContent>
          </Card>
        )}

        <Card className={`transition-all ${contractSigned ? 'border-emerald-200 bg-emerald-50/50' : 'bg-white'}`}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex gap-3">
                <div className={`mt-1 h-10 w-10 rounded-full flex items-center justify-center ${contractSigned ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'}`}>
                  {contractSigned ? <CheckCircle2 className="h-6 w-6" /> : <FileSignature className="h-6 w-6" />}
                </div>
                <div>
                  <CardTitle className="text-lg">Договор на оказание услуг</CardTitle>
                  <CardDescription className="mt-1">
                    Официальный договор на консультационные услуги по нутрициологии
                  </CardDescription>
                </div>
              </div>
              {contractSigned && (
                <span className="text-sm font-medium text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full whitespace-nowrap">
                  ✓ Подписано
                </span>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="p-4 bg-slate-50 rounded-lg border text-sm text-slate-600 mb-4 h-40 overflow-y-auto leading-relaxed">
              <p className="mb-2 font-semibold">ДОГОВОР ОФЕРТЫ № 2024/02-01</p>
              <p className="mb-2 text-slate-500">г. Москва, 6 Февраля 2024 г.</p>
              <p className="mb-2">Индивидуальный предприниматель Храмова-Воробьева Юлия Александровна, именуемый в дальнейшем «Исполнитель», с одной стороны, обязуется оказать консультационные услуги по нутрициологическому сопровождению.</p>
              <p className="mb-2">Заказчик обязуется оплатить услуги в порядке и размере, установленном настоящим Договором.</p>
              <p>Услуги носят консультационный и информационный характер. Исполнитель не является медицинским учреждением и не осуществляет медицинскую деятельность.</p>
            </div>
            {!contractSigned && (
              <Button onClick={() => initiateSigning("contract")} className="bg-[#0E8C8C] hover:bg-[#0C7A7A]" data-testid="button-sign-contract">
                <FileSignature className="mr-2 h-4 w-4" />
                Подписать через SMS
              </Button>
            )}
          </CardContent>
        </Card>

        <Card className={`transition-all ${disclaimerSigned ? 'border-emerald-200 bg-emerald-50/50' : 'bg-white'}`}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex gap-3">
                <div className={`mt-1 h-10 w-10 rounded-full flex items-center justify-center ${disclaimerSigned ? 'bg-emerald-100 text-emerald-600' : 'bg-orange-100 text-orange-600'}`}>
                  {disclaimerSigned ? <CheckCircle2 className="h-6 w-6" /> : <ShieldCheck className="h-6 w-6" />}
                </div>
                <div>
                  <CardTitle className="text-lg">Информированное согласие (Дисклеймер)</CardTitle>
                  <CardDescription className="mt-1">
                    Услуги носят рекомендательный характер и не заменяют врачебную помощь
                  </CardDescription>
                </div>
              </div>
              {disclaimerSigned && (
                <span className="text-sm font-medium text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full whitespace-nowrap">
                  ✓ Принято
                </span>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="p-4 bg-slate-50 rounded-lg border text-sm text-slate-600 mb-4 leading-relaxed">
              <p className="mb-2 font-semibold text-red-600">ВАЖНО: ОТКАЗ ОТ ОТВЕТСТВЕННОСТИ</p>
              <p className="mb-2">Я понимаю, что предоставляемые услуги <strong>не являются</strong> медицинской помощью, диагностикой или лечением заболеваний.</p>
              <p className="mb-2">Рекомендации по питанию и образу жизни носят исключительно информационный характер.</p>
              <p>Я подтверждаю, что для постановки диагноза и назначения медикаментозного лечения обращаюсь к врачу.</p>
            </div>
            {!disclaimerSigned && (
              <Button onClick={() => initiateSigning("disclaimer")} variant="outline" data-testid="button-sign-disclaimer">
                <CheckCircle2 className="mr-2 h-4 w-4" />
                Принять через SMS
              </Button>
            )}
          </CardContent>
        </Card>

        {contractSigned && disclaimerSigned && (
          <Card className="border-emerald-300 bg-emerald-50">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="h-12 w-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="h-7 w-7 text-emerald-600" />
              </div>
              <div>
                <p className="font-semibold text-emerald-800">Все документы подписаны</p>
                <p className="text-sm text-emerald-700">Подписи сохранены с датой и IP-адресом для юридической силы.</p>
              </div>
            </CardContent>
          </Card>
        )}
      </main>

      <Dialog open={isSmsModalOpen} onOpenChange={setIsSmsModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Подтверждение подписи</DialogTitle>
            <DialogDescription>
              {signingType === "contract" ? "Подписание договора на оказание услуг" : "Принятие информированного согласия"}
            </DialogDescription>
          </DialogHeader>

          {signInfo && (
            <div className="flex gap-3 p-3 rounded-xl bg-amber-50 border border-amber-200 my-2">
              <SmartphoneIcon className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-sm text-amber-800">
                {signInfo.smsSent 
                  ? <>Код отправлен на номер <strong>{signInfo.phone}</strong></>
                  : "SMS-сервис не настроен. Используйте код ниже."}
              </div>
            </div>
          )}

          {signInfo?.demoCode && (import.meta.env.DEV || !signInfo.smsSent) && (
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
              <p className="text-xs text-blue-600 font-semibold mb-1">
                {import.meta.env.DEV ? "Режим разработки — ваш код:" : "Ваш код:"}
              </p>
              <p className="text-3xl font-mono font-bold text-blue-800 tracking-widest text-center">{signInfo.demoCode}</p>
            </div>
          )}

          <div className="grid gap-2 py-2">
            <Label htmlFor="sign-code">Код из SMS (6 цифр)</Label>
            <Input
              id="sign-code"
              placeholder="000000"
              className="text-center text-2xl tracking-widest font-mono h-12"
              value={smsCode}
              onChange={(e) => setSmsCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              maxLength={6}
              inputMode="numeric"
              autoComplete="one-time-code"
              data-testid="input-sign-code"
            />
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Lock className="h-3 w-3" /> Код действителен 5 минут
            </p>
          </div>

          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="ghost" size="sm" onClick={handleResend} disabled={isResending} className="text-slate-500 text-xs">
              {isResending ? <Loader2 className="h-3 w-3 animate-spin mr-1" /> : <RefreshCw className="h-3 w-3 mr-1" />}
              Отправить повторно
            </Button>
            <div className="flex gap-2 ml-auto">
              <Button variant="secondary" onClick={() => setIsSmsModalOpen(false)}>Отмена</Button>
              <Button onClick={handleConfirmCode} className="bg-[#0E8C8C] hover:bg-[#0C7A7A]" disabled={isVerifying} data-testid="button-confirm-sign">
                {isVerifying ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                Подписать
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
