import { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  ChevronLeft, 
  CheckCircle2, 
  ShieldCheck, 
  FileSignature, 
  Lock 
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

export default function LegalPage() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const [contractSigned, setContractSigned] = useState(false);
  const [disclaimerSigned, setDisclaimerSigned] = useState(false);
  const [isSmsModalOpen, setIsSmsModalOpen] = useState(false);
  const [smsCode, setSmsCode] = useState("");
  const [signingType, setSigningType] = useState<"contract" | "disclaimer" | null>(null);

  const initiateSigning = (type: "contract" | "disclaimer") => {
    setSigningType(type);
    setIsSmsModalOpen(true);
    // Simulate SMS send
    toast({
      title: "Код отправлен",
      description: "Код подтверждения отправлен на ваш номер телефона.",
    });
  };

  const handleConfirmCode = () => {
    if (smsCode.length < 4) {
      toast({
        variant: "destructive",
        title: "Ошибка",
        description: "Введите корректный код из SMS.",
      });
      return;
    }

    if (signingType === "contract") {
      setContractSigned(true);
      toast({
        title: "Договор подписан",
        description: "Спасибо, договор успешно подписан.",
      });
    } else if (signingType === "disclaimer") {
      setDisclaimerSigned(true);
      toast({
        title: "Дисклеймер принят",
        description: "Вы приняли условия отказа от ответственности.",
      });
    }

    setIsSmsModalOpen(false);
    setSmsCode("");
    setSigningType(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="sticky top-0 z-10 bg-white border-b px-4 h-16 flex items-center justify-between">
        <Button variant="ghost" size="sm" onClick={() => setLocation("/dashboard/client")}>
          <ChevronLeft className="mr-1 h-5 w-5" />
          Назад в кабинет
        </Button>
        <span className="font-semibold text-slate-900">Юридические документы</span>
        <div className="w-20"></div>
      </header>

      <main className="max-w-3xl w-full mx-auto p-4 md:p-8 space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-slate-900">Подписание документов</h1>
          <p className="text-slate-500">Для начала работы необходимо подписать юридические документы.</p>
        </div>

        {/* Contract Section */}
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
                    Официальный договор на консультационные услуги по нутрициологии.
                  </CardDescription>
                </div>
              </div>
              {contractSigned && <span className="text-sm font-medium text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">Подписано</span>}
            </div>
          </CardHeader>
          <CardContent>
            <div className="p-4 bg-slate-50 rounded-lg border text-sm text-slate-600 mb-4 h-40 overflow-y-auto">
              <p className="mb-2"><strong>ДОГОВОР ОФЕРТЫ № 2024/02-01</strong></p>
              <p className="mb-2">г. Москва, 6 Февраля 2024 г.</p>
              <p className="mb-2">Индивидуальный предприниматель Храмова-Воробьева Юлия Александровна, именуемый в дальнейшем "Исполнитель", с одной стороны...</p>
              <p className="mb-2">...обязуется оказать консультационные услуги по нутрициологическому сопровождению...</p>
              <p>...Заказчик обязуется оплатить услуги в порядке и размере, установленном настоящим Договором...</p>
              {/* Mock content */}
            </div>
            {!contractSigned && (
              <Button onClick={() => initiateSigning("contract")} className="w-full sm:w-auto bg-[#0E8C8C] hover:bg-[#0C7A7A]">
                <FileSignature className="mr-2 h-4 w-4" />
                Подписать через SMS
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Disclaimer Section */}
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
                    Согласие с тем, что услуги носят рекомендательный характер и не заменяют врачебную помощь.
                  </CardDescription>
                </div>
              </div>
              {disclaimerSigned && <span className="text-sm font-medium text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">Подписано</span>}
            </div>
          </CardHeader>
          <CardContent>
            <div className="p-4 bg-slate-50 rounded-lg border text-sm text-slate-600 mb-4">
              <p className="mb-2 font-medium text-red-600">ВАЖНО: ОТКАЗ ОТ ОТВЕТСТВЕННОСТИ</p>
              <p className="mb-2">Я понимаю, что предоставляемые услуги не являются медицинской помощью, диагностикой или лечением заболеваний.</p>
              <p>Я подтверждаю, что для постановки диагноза и назначения медикаментозного лечения я должен обращаться к врачу.</p>
            </div>
            {!disclaimerSigned && (
              <Button onClick={() => initiateSigning("disclaimer")} variant="outline" className="w-full sm:w-auto">
                <CheckCircle2 className="mr-2 h-4 w-4" />
                Принять условия
              </Button>
            )}
          </CardContent>
        </Card>
      </main>

      {/* SMS Verification Modal */}
      <Dialog open={isSmsModalOpen} onOpenChange={setIsSmsModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Подтверждение подписи</DialogTitle>
            <DialogDescription>
              Введите 4-значный код, отправленный на ваш номер телефона для подписания документа.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center space-x-2 py-4">
            <div className="grid flex-1 gap-2">
              <Label htmlFor="code" className="sr-only">Код из SMS</Label>
              <Input
                id="code"
                placeholder="1234"
                className="text-center text-2xl tracking-widest"
                value={smsCode}
                onChange={(e) => setSmsCode(e.target.value)}
                maxLength={4}
              />
              <p className="text-xs text-muted-foreground text-center flex items-center justify-center gap-1">
                <Lock className="h-3 w-3" /> Код действителен 5 минут
              </p>
            </div>
          </div>
          <DialogFooter className="sm:justify-start">
            <Button type="button" variant="secondary" onClick={() => setIsSmsModalOpen(false)}>
              Отмена
            </Button>
            <Button type="button" onClick={handleConfirmCode} className="bg-[#0E8C8C] hover:bg-[#0C7A7A]">
              Подтвердить
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
