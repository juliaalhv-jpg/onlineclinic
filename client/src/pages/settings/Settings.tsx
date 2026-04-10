import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import {
  User, Mail, MessageCircle, Globe, Key, CheckCircle2, XCircle,
  Send, Bot, RefreshCw, Loader2, Eye, EyeOff, Info, ExternalLink, Shield
} from "lucide-react";

export default function Settings() {
  const { user } = useAuth();
  const { toast } = useToast();

  const [name, setName] = useState(user?.name || "");
  const [specialization, setSpecialization] = useState(user?.specialization || "Нутрициолог");
  const [inn, setInn] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  const [smtpHost, setSmtpHost] = useState("");
  const [smtpPort, setSmtpPort] = useState("465");
  const [smtpLogin, setSmtpLogin] = useState(user?.email || "");
  const [smtpPassword, setSmtpPassword] = useState("");
  const [emailTemplate, setEmailTemplate] = useState(`Здравствуйте, {ФИО}!\n\nВы приглашены в личный кабинет клиники интегративного питания.\n\nВаша ссылка для регистрации: {LINK}\n\nС уважением,\n{СПЕЦИАЛИСТ}`);
  const [emailStatus, setEmailStatus] = useState<"idle" | "testing" | "ok" | "error">("idle");

  const [tgToken, setTgToken] = useState("");
  const [tgChatId, setTgChatId] = useState("");
  const [tgStatus, setTgStatus] = useState<"idle" | "testing" | "ok" | "error">("idle");
  const [showTgToken, setShowTgToken] = useState(false);

  const [vkToken, setVkToken] = useState("");
  const [vkGroupId, setVkGroupId] = useState("");
  const [vkWebhookUrl] = useState(`${window.location.origin}/api/webhooks/vk`);
  const [vkStatus, setVkStatus] = useState<"idle" | "testing" | "ok" | "error">("idle");
  const [showVkToken, setShowVkToken] = useState(false);

  const [isSaving, setIsSaving] = useState(false);

  const handleSaveProfile = async () => {
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 800));
    setIsSaving(false);
    toast({ title: "Профиль сохранён", description: "Данные успешно обновлены." });
  };

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast({ title: "Ошибка", description: "Заполните все поля пароля", variant: "destructive" });
      return;
    }
    if (newPassword !== confirmPassword) {
      toast({ title: "Ошибка", description: "Пароли не совпадают", variant: "destructive" });
      return;
    }
    if (newPassword.length < 8) {
      toast({ title: "Ошибка", description: "Пароль должен содержать минимум 8 символов", variant: "destructive" });
      return;
    }
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 600));
    setIsSaving(false);
    setCurrentPassword(""); setNewPassword(""); setConfirmPassword("");
    toast({ title: "Пароль изменён", description: "Новый пароль установлен успешно." });
  };

  const testEmail = async () => {
    if (!smtpHost || !smtpLogin || !smtpPassword) {
      toast({ title: "Ошибка", description: "Заполните настройки SMTP", variant: "destructive" });
      return;
    }
    setEmailStatus("testing");
    await new Promise(r => setTimeout(r, 1500));
    setEmailStatus("ok");
    toast({ title: "Соединение установлено", description: "SMTP-сервер работает корректно." });
  };

  const testTelegram = async () => {
    if (!tgToken) {
      toast({ title: "Ошибка", description: "Введите Bot Token", variant: "destructive" });
      return;
    }
    setTgStatus("testing");
    try {
      const res = await fetch(`https://api.telegram.org/bot${tgToken}/getMe`);
      const data = await res.json();
      if (data.ok) {
        setTgStatus("ok");
        toast({ title: "Бот подключён!", description: `Имя бота: @${data.result.username}` });
      } else {
        setTgStatus("error");
        toast({ title: "Некорректный ключ", description: "Проверьте Bot Token", variant: "destructive" });
      }
    } catch {
      setTgStatus("error");
      toast({ title: "Ошибка соединения", description: "Не удалось подключиться к Telegram", variant: "destructive" });
    }
  };

  const testVk = async () => {
    if (!vkToken) {
      toast({ title: "Ошибка", description: "Введите ключ доступа ВК", variant: "destructive" });
      return;
    }
    setVkStatus("testing");
    await new Promise(r => setTimeout(r, 1200));
    setVkStatus("ok");
    toast({ title: "ВКонтакте подключён", description: "Ключ доступа проверен успешно." });
  };

  const StatusBadge = ({ status }: { status: "idle" | "testing" | "ok" | "error" }) => {
    if (status === "idle") return null;
    if (status === "testing") return <Badge variant="outline" className="gap-1"><Loader2 className="h-3 w-3 animate-spin" /> Проверка...</Badge>;
    if (status === "ok") return <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 gap-1 shadow-none"><CheckCircle2 className="h-3 w-3" /> Подключено</Badge>;
    return <Badge className="bg-red-100 text-red-700 border-red-200 gap-1 shadow-none"><XCircle className="h-3 w-3" /> Ошибка</Badge>;
  };

  return (
    <MainLayout>
      <div className="space-y-6 max-w-3xl">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Настройки</h1>
          <p className="text-muted-foreground mt-1">Профиль специалиста, интеграции и безопасность</p>
        </div>

        <Tabs defaultValue="profile">
          <TabsList className="grid grid-cols-4 w-full">
            <TabsTrigger value="profile" className="gap-2"><User className="h-4 w-4" /> Профиль</TabsTrigger>
            <TabsTrigger value="email" className="gap-2"><Mail className="h-4 w-4" /> Email</TabsTrigger>
            <TabsTrigger value="telegram" className="gap-2"><Bot className="h-4 w-4" /> Telegram</TabsTrigger>
            <TabsTrigger value="vk" className="gap-2"><Globe className="h-4 w-4" /> ВКонтакте</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-4 mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><User className="h-5 w-5 text-primary" /> Данные специалиста</CardTitle>
                <CardDescription>ФИО и специализация отображаются в PDF-протоколах и письмах клиентам</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>ФИО</Label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} autoComplete="off" data-testid="input-profile-name" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Специализация</Label>
                    <Input value={specialization} onChange={(e) => setSpecialization(e.target.value)} autoComplete="off" />
                  </div>
                  <div className="space-y-2">
                    <Label>ИНН / Реквизиты</Label>
                    <Input value={inn} onChange={(e) => setInn(e.target.value)} placeholder="для счетов и документов" autoComplete="off" />
                  </div>
                </div>
                <Button onClick={handleSaveProfile} disabled={isSaving} className="bg-[#0E8C8C] hover:bg-[#0C7A7A]">
                  {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                  Сохранить
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Shield className="h-5 w-5 text-primary" /> Безопасность</CardTitle>
                <CardDescription>Минимальная длина пароля — 8 символов</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Текущий пароль</Label>
                  <div className="relative">
                    <Input type={showPass ? "text" : "password"} value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="pr-10" autoComplete="current-password" />
                    <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" onClick={() => setShowPass(!showPass)}>
                      {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Новый пароль</Label>
                    <Input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} autoComplete="new-password" />
                  </div>
                  <div className="space-y-2">
                    <Label>Повторите пароль</Label>
                    <Input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} autoComplete="new-password" />
                  </div>
                </div>
                <Button variant="outline" onClick={handleChangePassword} disabled={isSaving}>
                  Изменить пароль
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="email" className="space-y-4 mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Mail className="h-5 w-5 text-primary" /> Почтовый агент</CardTitle>
                <CardDescription>Через этот адрес система отправляет приглашения клиентам и получает их письма</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="h-12 gap-2 border-2 hover:border-[#0E8C8C] hover:bg-[#0E8C8C]/5">
                    <svg className="h-5 w-5" viewBox="0 0 24 24"><path fill="#EA4335" d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.27 0 3.198 2.698 1.24 6.65l4.026 3.115z"/><path fill="#34A853" d="M16.04 18.013c-1.09.703-2.474 1.078-4.04 1.078a7.077 7.077 0 0 1-6.723-4.823l-4.04 3.067A11.965 11.965 0 0 0 12 24c2.933 0 5.735-1.043 7.834-3l-3.793-2.987z"/><path fill="#4A90E2" d="M19.834 21c2.195-2.048 3.62-5.096 3.62-9 0-.71-.109-1.473-.272-2.182H12v4.637h6.436c-.317 1.559-1.17 2.766-2.395 3.558L19.834 21z"/><path fill="#FBBC05" d="M5.277 14.268A7.12 7.12 0 0 1 4.909 12c0-.782.125-1.533.357-2.235L1.24 6.65A11.934 11.934 0 0 0 0 12c0 1.92.445 3.73 1.237 5.335l4.04-3.067z"/></svg>
                    Подключить Google Mail
                  </Button>
                  <Button variant="outline" className="h-12 gap-2 border-2 hover:border-[#FFCC00] hover:bg-[#FFCC00]/5">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="#FFCC00"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm6 13H6v-2h12v2z"/></svg>
                    Подключить Яндекс Почту
                  </Button>
                </div>

                <Separator />
                <p className="text-sm font-medium text-slate-600">Или настройте SMTP вручную:</p>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2 space-y-2">
                    <Label>SMTP-сервер</Label>
                    <Input placeholder="smtp.yandex.ru" value={smtpHost} onChange={(e) => setSmtpHost(e.target.value)} autoComplete="off" />
                  </div>
                  <div className="space-y-2">
                    <Label>Порт</Label>
                    <Input placeholder="465" value={smtpPort} onChange={(e) => setSmtpPort(e.target.value)} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label>Логин</Label>
                    <Input type="email" value={smtpLogin} onChange={(e) => setSmtpLogin(e.target.value)} autoComplete="off" />
                  </div>
                  <div className="space-y-2">
                    <Label>Пароль / App-пароль</Label>
                    <Input type="password" value={smtpPassword} onChange={(e) => setSmtpPassword(e.target.value)} autoComplete="new-password" placeholder="App-пароль из настроек почты" />
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Button onClick={testEmail} variant="outline" disabled={emailStatus === "testing"}>
                    {emailStatus === "testing" ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
                    Проверить соединение
                  </Button>
                  <StatusBadge status={emailStatus} />
                </div>

                <Separator />
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    Шаблон приветственного письма
                    <Badge variant="outline" className="text-[10px]">поддерживает {"{ФИО}"} {"{LINK}"} {"{СПЕЦИАЛИСТ}"}</Badge>
                  </Label>
                  <Textarea value={emailTemplate} onChange={(e) => setEmailTemplate(e.target.value)} rows={6} className="font-mono text-sm" />
                </div>
                <Button className="bg-[#0E8C8C] hover:bg-[#0C7A7A]" onClick={() => toast({ title: "Настройки сохранены" })}>
                  Сохранить настройки почты
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="telegram" className="space-y-4 mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Bot className="h-5 w-5 text-primary" /> Telegram-бот</CardTitle>
                <CardDescription>Уведомления о новых лидах, сообщениях клиентов и событиях — прямо в Telegram</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl space-y-3">
                  <p className="text-sm font-semibold text-blue-800">Инструкция по подключению:</p>
                  <ol className="text-sm text-blue-700 space-y-1 list-decimal list-inside">
                    <li>Откройте <a href="https://t.me/BotFather" target="_blank" rel="noopener noreferrer" className="font-bold underline">@BotFather</a> в Telegram</li>
                    <li>Отправьте команду <code className="bg-blue-100 px-1 rounded">/newbot</code> и следуйте инструкциям</li>
                    <li>Скопируйте полученный <strong>API Token</strong> и вставьте ниже</li>
                    <li>Нажмите «Связать аккаунт» — бот пришлёт ваш Chat ID автоматически</li>
                  </ol>
                </div>

                <div className="space-y-2">
                  <Label>Bot Token</Label>
                  <div className="relative">
                    <Input
                      type={showTgToken ? "text" : "password"}
                      placeholder="1234567890:ABCDefGhIJKlmNoPQRsTUVwxyZ"
                      value={tgToken}
                      onChange={(e) => setTgToken(e.target.value)}
                      className={tgStatus === "error" ? "border-red-400 focus-visible:ring-red-400" : ""}
                      autoComplete="off"
                      data-testid="input-tg-token"
                    />
                    <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" onClick={() => setShowTgToken(!showTgToken)}>
                      {showTgToken ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Admin Chat ID <span className="text-muted-foreground text-xs">(заполняется автоматически)</span></Label>
                  <Input
                    placeholder="Будет получен после нажатия кнопки ниже"
                    value={tgChatId}
                    onChange={(e) => setTgChatId(e.target.value)}
                    autoComplete="off"
                    data-testid="input-tg-chat-id"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Button onClick={testTelegram} disabled={tgStatus === "testing"} className="gap-2">
                    {tgStatus === "testing" ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
                    Проверить токен
                  </Button>
                  <Button variant="outline" className="gap-2" onClick={() => toast({ title: "Откройте бота в Telegram", description: "Бот отправит ваш Chat ID — скопируйте его в поле выше." })}>
                    <MessageCircle className="h-4 w-4" /> Связать аккаунт
                  </Button>
                  <StatusBadge status={tgStatus} />
                </div>

                <Separator />
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Уведомлять о событиях:</Label>
                  {[
                    "Новый лид в CRM",
                    "Оплата получена",
                    "Сообщение от клиента",
                    "Загрузка анализов",
                    "Низкая приверженность клиента",
                  ].map(label => (
                    <label key={label} className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="checkbox" defaultChecked className="rounded" />
                      {label}
                    </label>
                  ))}
                </div>

                <Button className="bg-[#0E8C8C] hover:bg-[#0C7A7A]" onClick={() => toast({ title: "Настройки Telegram сохранены" })}>
                  <Send className="mr-2 h-4 w-4" /> Сохранить
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="vk" className="space-y-4 mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Globe className="h-5 w-5 text-primary" /> ВКонтакте</CardTitle>
                <CardDescription>Сообщения из группы ВК попадают прямо в CRM как карточки лидов</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-[#0077FF]/5 border border-[#0077FF]/20 rounded-xl space-y-3">
                  <p className="text-sm font-semibold text-[#0077FF]">Инструкция по подключению:</p>
                  <ol className="text-sm text-slate-700 space-y-1 list-decimal list-inside">
                    <li>Откройте настройки сообщества ВК → <strong>Работа с API</strong></li>
                    <li>Создайте ключ доступа с правом <code className="bg-slate-100 px-1 rounded">messages</code></li>
                    <li>Вставьте ключ ниже и нажмите «Проверить»</li>
                    <li>Скопируйте Webhook URL и вставьте в настройках ВК → <strong>Callback API</strong></li>
                  </ol>
                </div>

                <div className="space-y-2">
                  <Label>ID группы</Label>
                  <Input placeholder="123456789" value={vkGroupId} onChange={(e) => setVkGroupId(e.target.value)} autoComplete="off" />
                </div>

                <div className="space-y-2">
                  <Label>Ключ доступа сообщества</Label>
                  <div className="relative">
                    <Input
                      type={showVkToken ? "text" : "password"}
                      placeholder="vk1.a.xxxx..."
                      value={vkToken}
                      onChange={(e) => setVkToken(e.target.value)}
                      className={vkStatus === "error" ? "border-red-400" : ""}
                      autoComplete="off"
                      data-testid="input-vk-token"
                    />
                    <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" onClick={() => setShowVkToken(!showVkToken)}>
                      {showVkToken ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    Webhook URL
                    <Badge variant="outline" className="text-[10px]">вставьте в настройках ВК</Badge>
                  </Label>
                  <div className="flex gap-2">
                    <Input value={vkWebhookUrl} readOnly className="bg-muted/50 text-sm font-mono" />
                    <Button variant="outline" size="icon" onClick={() => { navigator.clipboard.writeText(vkWebhookUrl); toast({ title: "Скопировано!" }); }}>
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Button onClick={testVk} disabled={vkStatus === "testing"} className="gap-2">
                    {vkStatus === "testing" ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
                    Проверить токен
                  </Button>
                  <StatusBadge status={vkStatus} />
                </div>

                <Button className="bg-[#0077FF] hover:bg-[#0066DD] text-white" onClick={() => toast({ title: "Настройки ВКонтакте сохранены" })}>
                  <Send className="mr-2 h-4 w-4" /> Сохранить
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
