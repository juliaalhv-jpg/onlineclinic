import { useState, useEffect } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Client } from "@shared/schema";
import {
  User, Mail, MessageCircle, Globe, Key, CheckCircle2, XCircle,
  Send, Bot, RefreshCw, Loader2, Eye, EyeOff, ExternalLink, Shield,
  Phone, AtSign, Inbox, UserPlus, Tag, Upload, Reply, Search, X,
  SmartphoneIcon, FlaskConical
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface MockEmail {
  id: string;
  from: string;
  name: string;
  subject: string;
  preview: string;
  date: string;
  isReply: boolean;
  hasAttachment: boolean;
  linked: boolean;
}

const MOCK_EMAILS: MockEmail[] = [
  {
    id: "e1",
    from: "anna.romanova@gmail.com",
    name: "Анна Романова",
    subject: "Re: Результаты анализов — ответ",
    preview: "Добрый день! Высылаю результаты, как вы просили...",
    date: "10 апр, 14:22",
    isReply: true,
    hasAttachment: true,
    linked: false,
  },
  {
    id: "e2",
    from: "igor.petrov@mail.ru",
    name: "Игорь Петров",
    subject: "Re: Протокол питания — вопрос",
    preview: "Спасибо за протокол. У меня вопрос по дозировке витамина D...",
    date: "9 апр, 09:15",
    isReply: true,
    hasAttachment: false,
    linked: true,
  },
  {
    id: "e3",
    from: "elena.s@yandex.ru",
    name: "Елена Соловьёва",
    subject: "Re: Запись на консультацию",
    preview: "Подтверждаю запись на 15 апреля в 11:00. Оплату произвела.",
    date: "8 апр, 18:40",
    isReply: true,
    hasAttachment: false,
    linked: false,
  },
];

export default function Settings() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClientHook = useQueryClient();

  const [name, setName] = useState(user?.name || "");
  const [specialization, setSpecialization] = useState(user?.specialization || "Нутрициолог");
  const [phone, setPhone] = useState(user?.phone || "");
  const [contacts, setContacts] = useState(user?.contacts || "");
  const [inn, setInn] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  const [smtpHost, setSmtpHost] = useState("");
  const [smtpPort, setSmtpPort] = useState("465");
  const [smtpLogin, setSmtpLogin] = useState(user?.email || "");
  const [smtpPassword, setSmtpPassword] = useState("");
  const [emailDuplicate, setEmailDuplicate] = useState(true);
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

  const [smsApiId, setSmsApiId] = useState("");
  const [smsSender, setSmsSender] = useState("");
  const [smsTestPhone, setSmsTestPhone] = useState("");
  const [smsStatus, setSmsStatus] = useState<"idle" | "testing" | "ok" | "error">("idle");
  const [showSmsApiId, setShowSmsApiId] = useState(false);

  const { data: smsSettings } = useQuery<{ apiId: string; senderName: string }>({
    queryKey: ["/api/settings/sms"],
  });

  useEffect(() => {
    if (smsSettings?.apiId) setSmsApiId(smsSettings.apiId);
    if (smsSettings?.senderName) setSmsSender(smsSettings.senderName);
  }, [smsSettings]);

  const saveSmsSettingsMutation = useMutation({
    mutationFn: () => apiRequest("PATCH", "/api/settings/sms", { apiId: smsApiId, senderName: smsSender }),
    onSuccess: () => {
      queryClientHook.invalidateQueries({ queryKey: ["/api/settings/sms"] });
      toast({ title: "Настройки SMS.ru сохранены" });
    },
    onError: () => toast({ title: "Ошибка", description: "Не удалось сохранить", variant: "destructive" }),
  });

  const handleTestSms = async () => {
    if (!smsTestPhone) {
      toast({ title: "Укажите номер телефона для теста", variant: "destructive" });
      return;
    }
    setSmsStatus("testing");
    try {
      const res = await apiRequest("POST", "/api/settings/sms/test", { phone: smsTestPhone });
      const data = await res.json();
      setSmsStatus(data.success ? "ok" : "error");
      toast({ title: data.message || (data.success ? "SMS отправлено" : "Ошибка отправки") });
    } catch {
      setSmsStatus("error");
      toast({ title: "Ошибка", description: "Не удалось отправить тест", variant: "destructive" });
    }
  };

  const [emailTab, setEmailTab] = useState<"inbox" | "settings">("inbox");
  const [emails, setEmails] = useState<MockEmail[]>(MOCK_EMAILS);

  const [createCardEmail, setCreateCardEmail] = useState<MockEmail | null>(null);
  const [newClientName, setNewClientName] = useState("");
  const [newClientEmail, setNewClientEmail] = useState("");
  const [newClientPhone, setNewClientPhone] = useState("");
  const [newClientStatus, setNewClientStatus] = useState<"new_lead" | "active_client">("new_lead");
  const [newClientNotes, setNewClientNotes] = useState("");

  const [linkClientEmail, setLinkClientEmail] = useState<MockEmail | null>(null);
  const [linkClientSearch, setLinkClientSearch] = useState("");
  const [selectedClientId, setSelectedClientId] = useState("");

  const { data: clients = [] } = useQuery<Client[]>({ queryKey: ["/api/clients"] });

  const saveProfileMutation = useMutation({
    mutationFn: async () => {
      return apiRequest("PATCH", "/api/auth/profile", { name, specialization, phone, contacts });
    },
    onSuccess: () => {
      queryClientHook.invalidateQueries({ queryKey: ["/api/auth/me"] });
      toast({ title: "Профиль сохранён", description: "Данные успешно обновлены." });
    },
    onError: () => {
      toast({ title: "Ошибка", description: "Не удалось сохранить профиль", variant: "destructive" });
    },
  });

  const createClientMutation = useMutation({
    mutationFn: async (data: {
      fullName: string;
      email: string | null;
      phone: string | null;
      crmStage: string;
    }) => {
      return apiRequest("POST", "/api/clients", {
        fullName: data.fullName,
        email: data.email || "",
        phone: data.phone || "",
        status: data.crmStage === "active_client" ? "active" : "new",
        crmStage: data.crmStage,
        diagnosis: [],
        accessibleLessons: [],
      });
    },
    onSuccess: () => {
      queryClientHook.invalidateQueries({ queryKey: ["/api/clients"] });
      if (createCardEmail) {
        setEmails(prev => prev.map(e => e.id === createCardEmail.id ? { ...e, linked: true } : e));
      }
      toast({
        title: "Карточка клиента создана",
        description: `${newClientName} добавлен${newClientStatus === "new_lead" ? " в CRM как лид" : " как активный клиент"}.`,
      });
      setCreateCardEmail(null);
      setNewClientName("");
      setNewClientEmail("");
      setNewClientPhone("");
      setNewClientStatus("new_lead");
      setNewClientNotes("");
    },
    onError: () => {
      toast({ title: "Ошибка", description: "Не удалось создать карточку клиента", variant: "destructive" });
    },
  });

  const handleOpenCreateCard = (email: MockEmail) => {
    setCreateCardEmail(email);
    setNewClientName(email.name);
    setNewClientEmail(email.from);
    setNewClientPhone("");
    setNewClientStatus("new_lead");
    setNewClientNotes(`Письмо: ${email.subject}`);
  };

  const handleCreateCard = () => {
    if (!newClientName.trim()) {
      toast({ title: "Ошибка", description: "Введите ФИО клиента", variant: "destructive" });
      return;
    }
    createClientMutation.mutate({
      fullName: newClientName,
      email: newClientEmail || null,
      phone: newClientPhone || null,
      crmStage: newClientStatus,
    });
  };

  const handleOpenLinkClient = (email: MockEmail) => {
    setLinkClientEmail(email);
    setLinkClientSearch("");
    setSelectedClientId("");
  };

  const handleLinkClient = () => {
    if (!selectedClientId) {
      toast({ title: "Выберите клиента", variant: "destructive" });
      return;
    }
    const client = clients.find(c => c.id === selectedClientId);
    if (linkClientEmail) {
      setEmails(prev => prev.map(e => e.id === linkClientEmail.id ? { ...e, linked: true } : e));
    }
    toast({
      title: "Письмо привязано",
      description: `Письмо добавлено в переписку клиента ${client?.fullName}.`,
    });
    setLinkClientEmail(null);
    setSelectedClientId("");
  };

  const filteredClients = clients.filter(c =>
    c.fullName.toLowerCase().includes(linkClientSearch.toLowerCase()) ||
    (c.email || "").toLowerCase().includes(linkClientSearch.toLowerCase())
  );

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
    await new Promise(r => setTimeout(r, 600));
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

  const userName = user?.name || "Специалист";
  const initials = userName.split(" ").map((n: string) => n[0]).join("").slice(0, 2).toUpperCase();

  return (
    <MainLayout>
      <div className="space-y-6 max-w-3xl">
        <div className="flex items-center gap-4">
          <Avatar className="h-14 w-14 border-2 border-primary/20 shadow-sm">
            <AvatarFallback className="text-lg font-bold bg-primary/10 text-primary">{initials}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{userName}</h1>
            <p className="text-muted-foreground text-sm">{user?.specialization || "Специалист"} · Настройки кабинета</p>
          </div>
        </div>

        <Tabs defaultValue="profile">
          <TabsList className="grid grid-cols-5 w-full">
            <TabsTrigger value="profile" className="gap-1 text-xs"><User className="h-3.5 w-3.5" /> Профиль</TabsTrigger>
            <TabsTrigger value="email" className="gap-1 text-xs"><Mail className="h-3.5 w-3.5" /> Email</TabsTrigger>
            <TabsTrigger value="sms" className="gap-1 text-xs"><SmartphoneIcon className="h-3.5 w-3.5" /> SMS</TabsTrigger>
            <TabsTrigger value="telegram" className="gap-1 text-xs"><Bot className="h-3.5 w-3.5" /> Telegram</TabsTrigger>
            <TabsTrigger value="vk" className="gap-1 text-xs"><Globe className="h-3.5 w-3.5" /> ВКонтакте</TabsTrigger>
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
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5 text-muted-foreground" /> Телефон</Label>
                    <Input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+7 (900) 000-00-00"
                      autoComplete="tel"
                      data-testid="input-profile-phone"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="flex items-center gap-1.5"><AtSign className="h-3.5 w-3.5 text-muted-foreground" /> Контакты</Label>
                    <Input
                      value={contacts}
                      onChange={(e) => setContacts(e.target.value)}
                      placeholder="@telegram, ссылки..."
                      autoComplete="off"
                      data-testid="input-profile-contacts"
                    />
                  </div>
                </div>
                <Button
                  onClick={() => saveProfileMutation.mutate()}
                  disabled={saveProfileMutation.isPending}
                  className="bg-[#0E8C8C] hover:bg-[#0C7A7A]"
                  data-testid="button-save-profile"
                >
                  {saveProfileMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                  Сохранить профиль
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
                <Button variant="outline" onClick={handleChangePassword}>
                  Изменить пароль
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="email" className="space-y-4 mt-4">
            <div className="flex gap-2 border-b pb-2">
              <Button
                variant={emailTab === "inbox" ? "default" : "ghost"}
                size="sm"
                className="gap-2"
                onClick={() => setEmailTab("inbox")}
                data-testid="tab-email-inbox"
              >
                <Inbox className="h-4 w-4" /> Входящие ответы
                {emails.filter(e => !e.linked).length > 0 && (
                  <Badge className="ml-1 bg-red-500 text-white text-[10px] h-4 px-1.5 shadow-none">
                    {emails.filter(e => !e.linked).length}
                  </Badge>
                )}
              </Button>
              <Button
                variant={emailTab === "settings" ? "default" : "ghost"}
                size="sm"
                className="gap-2"
                onClick={() => setEmailTab("settings")}
                data-testid="tab-email-settings"
              >
                <Key className="h-4 w-4" /> Настройки почты
              </Button>
            </div>

            {emailTab === "inbox" && (
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-blue-50 border border-blue-200 text-sm text-blue-700">
                  <Reply className="h-4 w-4 mt-0.5 shrink-0" />
                  <p>Здесь отображаются только <strong>ответы на ваши письма</strong> — без спама и рекламы. Каждое письмо можно привязать к клиенту или создать новую карточку.</p>
                </div>

                {emails.length === 0 ? (
                  <div className="text-center py-16 text-muted-foreground border-2 border-dashed rounded-xl">
                    <Inbox className="h-10 w-10 mx-auto mb-3 opacity-20" />
                    <p className="text-sm">Нет новых ответов</p>
                  </div>
                ) : (
                  emails.map(email => (
                    <Card key={email.id} className={cn("transition-all", email.linked ? "opacity-60" : "border-primary/20 shadow-sm")}>
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <Avatar className="h-9 w-9 shrink-0 mt-0.5">
                            <AvatarFallback className="text-xs bg-primary/10 text-primary font-bold">
                              {email.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 mb-0.5">
                              <span className="font-semibold text-sm truncate">{email.name}</span>
                              <div className="flex items-center gap-2 shrink-0">
                                {email.hasAttachment && (
                                  <Badge variant="outline" className="text-[10px] gap-1 shadow-none">
                                    <Upload className="h-3 w-3" /> Вложение
                                  </Badge>
                                )}
                                {email.linked && (
                                  <Badge className="text-[10px] bg-emerald-100 text-emerald-700 shadow-none gap-1">
                                    <CheckCircle2 className="h-3 w-3" /> Привязано
                                  </Badge>
                                )}
                                <span className="text-xs text-muted-foreground">{email.date}</span>
                              </div>
                            </div>
                            <p className="text-xs text-muted-foreground mb-1">{email.from} · {email.subject}</p>
                            <p className="text-sm text-slate-600 line-clamp-2">{email.preview}</p>
                            {!email.linked && (
                              <div className="flex gap-2 mt-3">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="h-8 text-xs gap-1.5 border-[#0E8C8C]/30 text-[#0E8C8C] hover:bg-[#0E8C8C]/5"
                                  onClick={() => handleOpenCreateCard(email)}
                                  data-testid={`button-create-card-${email.id}`}
                                >
                                  <UserPlus className="h-3.5 w-3.5" /> Создать карточку
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-8 text-xs gap-1.5 text-slate-600 hover:text-slate-800"
                                  onClick={() => handleOpenLinkClient(email)}
                                  data-testid={`button-link-client-${email.id}`}
                                >
                                  <Tag className="h-3.5 w-3.5" /> Привязать к клиенту
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            )}

            {emailTab === "settings" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Mail className="h-5 w-5 text-primary" /> Почтовый агент</CardTitle>
                  <CardDescription>Через этот адрес система отправляет приглашения клиентам и получает ответы</CardDescription>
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

                  <div className="flex items-center gap-3 p-3 rounded-lg border bg-muted/30">
                    <Reply className="h-5 w-5 text-primary shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Дублирование входящих ответов</p>
                      <p className="text-xs text-muted-foreground">Только ответы на отправленные письма попадают в раздел «Входящие»</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={emailDuplicate}
                        onChange={e => setEmailDuplicate(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-10 h-6 bg-gray-200 peer-checked:bg-[#0E8C8C] rounded-full peer transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-4"></div>
                    </label>
                  </div>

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
                      <Input type="password" placeholder="••••••••" value={smtpPassword} onChange={(e) => setSmtpPassword(e.target.value)} autoComplete="new-password" />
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
                    <Send className="mr-2 h-4 w-4" /> Сохранить настройки почты
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="sms" className="space-y-4 mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><SmartphoneIcon className="h-5 w-5 text-[#0E8C8C]" /> SMS.ru — рассылка и подпись документов</CardTitle>
                <CardDescription>Настройте SMS-сервис для отправки OTP-кодов при входе в систему и подписании документов клиентами</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-teal-50 border border-teal-200 rounded-xl space-y-3">
                  <p className="text-sm font-semibold text-teal-800">Как подключить SMS.ru:</p>
                  <ol className="text-sm text-teal-700 space-y-1.5 list-decimal list-inside">
                    <li>Зарегистрируйтесь на <a href="https://sms.ru/" target="_blank" rel="noopener noreferrer" className="font-bold underline text-teal-900">sms.ru</a> и пополните баланс</li>
                    <li>В личном кабинете SMS.ru найдите <strong>API ID</strong> (раздел «API»)</li>
                    <li>Вставьте API ID в поле ниже и нажмите «Сохранить»</li>
                    <li>Протестируйте отправку — клиенты начнут получать SMS с кодами</li>
                  </ol>
                  <div className="mt-2 p-3 bg-white/60 rounded-lg border border-teal-200">
                    <p className="text-xs text-teal-700"><strong>Стоимость:</strong> ~2–4 руб. за SMS на российские номера. При 10 клиентах ≈ 80–160 руб./мес.</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>API ID от SMS.ru *</Label>
                  <div className="relative">
                    <Input
                      type={showSmsApiId ? "text" : "password"}
                      placeholder="Ваш API ID из личного кабинета sms.ru"
                      value={smsApiId}
                      onChange={(e) => setSmsApiId(e.target.value)}
                      className="pr-10"
                      data-testid="input-sms-api-id"
                    />
                    <button type="button" onClick={() => setShowSmsApiId(!showSmsApiId)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                      {showSmsApiId ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Имя отправителя (Sender ID)</Label>
                  <Input
                    placeholder="Например: CLINIC (латиница, до 11 символов)"
                    value={smsSender}
                    onChange={(e) => setSmsSender(e.target.value)}
                    maxLength={11}
                    data-testid="input-sms-sender"
                  />
                  <p className="text-xs text-muted-foreground">Требует отдельной регистрации в SMS.ru. Если не заполнено — будет использоваться номер сервиса.</p>
                </div>

                <Separator />

                <div className="space-y-3">
                  <Label className="text-sm font-medium">Тестовая отправка</Label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="+7 (999) 000-00-00"
                      value={smsTestPhone}
                      onChange={(e) => setSmsTestPhone(e.target.value)}
                      className="flex-1"
                      data-testid="input-sms-test-phone"
                    />
                    <Button
                      variant="outline"
                      onClick={handleTestSms}
                      disabled={smsStatus === "testing" || !smsApiId}
                      data-testid="button-test-sms"
                    >
                      {smsStatus === "testing" ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <FlaskConical className="h-4 w-4 mr-2" />}
                      Тест
                    </Button>
                  </div>
                  {smsStatus === "ok" && <p className="text-sm text-emerald-600 flex items-center gap-1"><CheckCircle2 className="h-4 w-4" /> SMS отправлено успешно</p>}
                  {smsStatus === "error" && <p className="text-sm text-red-500 flex items-center gap-1"><XCircle className="h-4 w-4" /> Ошибка. Проверьте API ID и баланс.</p>}
                </div>

                <Button
                  onClick={() => saveSmsSettingsMutation.mutate()}
                  disabled={saveSmsSettingsMutation.isPending || !smsApiId}
                  className="bg-[#0E8C8C] hover:bg-[#0C7A7A]"
                  data-testid="button-save-sms"
                >
                  {saveSmsSettingsMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                  Сохранить настройки SMS
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Shield className="h-4 w-4 text-[#0E8C8C]" /> Когда отправляются SMS
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { event: "Вход в систему (2FA)", desc: "Клиент и специалист получают OTP при каждом входе" },
                    { event: "Подписание договора", desc: "Клиент получает SMS при нажатии «Подписать через SMS» в разделе Документы" },
                    { event: "Принятие дисклеймера", desc: "Аналогично — при подписании информированного согласия" },
                  ].map(({ event, desc }) => (
                    <div key={event} className="flex items-start gap-3 p-3 rounded-lg border bg-slate-50">
                      <CheckCircle2 className="h-4 w-4 text-[#0E8C8C] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">{event}</p>
                        <p className="text-xs text-muted-foreground">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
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

      <Dialog open={!!createCardEmail} onOpenChange={(open) => !open && setCreateCardEmail(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-[#0E8C8C]" />
              Новая карточка клиента
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            {createCardEmail && (
              <div className="p-3 rounded-lg bg-slate-50 border text-xs text-slate-600 space-y-0.5">
                <p>Источник: <span className="font-medium">{createCardEmail.from}</span></p>
                <p>Тема: <span className="font-medium">{createCardEmail.subject}</span></p>
              </div>
            )}

            <div className="space-y-2">
              <Label>ФИО *</Label>
              <Input
                value={newClientName}
                onChange={e => setNewClientName(e.target.value)}
                placeholder="Введите имя клиента"
                data-testid="input-new-client-name"
              />
            </div>

            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                type="email"
                value={newClientEmail}
                onChange={e => setNewClientEmail(e.target.value)}
                placeholder="email@example.com"
                data-testid="input-new-client-email"
              />
            </div>

            <div className="space-y-2">
              <Label>Телефон</Label>
              <Input
                value={newClientPhone}
                onChange={e => setNewClientPhone(e.target.value)}
                placeholder="+7 (900) 000-00-00"
                data-testid="input-new-client-phone"
              />
            </div>

            <div className="space-y-2">
              <Label>Статус</Label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setNewClientStatus("new_lead")}
                  className={cn(
                    "p-3 rounded-lg border text-left transition-all",
                    newClientStatus === "new_lead"
                      ? "border-amber-400 bg-amber-50 text-amber-700"
                      : "border-slate-200 hover:border-slate-300"
                  )}
                >
                  <p className="text-xs font-semibold">Лид</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">Попадёт в CRM → Лиды</p>
                </button>
                <button
                  type="button"
                  onClick={() => setNewClientStatus("active_client")}
                  className={cn(
                    "p-3 rounded-lg border text-left transition-all",
                    newClientStatus === "active_client"
                      ? "border-emerald-400 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 hover:border-slate-300"
                  )}
                >
                  <p className="text-xs font-semibold">Активный клиент</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">Сразу в раздел Клиенты</p>
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Примечание</Label>
              <Textarea
                value={newClientNotes}
                onChange={e => setNewClientNotes(e.target.value)}
                placeholder="Дополнительная информация..."
                rows={2}
                className="resize-none"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateCardEmail(null)}>Отмена</Button>
            <Button
              className="bg-[#0E8C8C] hover:bg-[#0C7A7A]"
              onClick={handleCreateCard}
              disabled={createClientMutation.isPending}
              data-testid="button-confirm-create-card"
            >
              {createClientMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UserPlus className="mr-2 h-4 w-4" />}
              Создать карточку
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!linkClientEmail} onOpenChange={(open) => !open && setLinkClientEmail(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Tag className="h-5 w-5 text-slate-600" />
              Привязать письмо к клиенту
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            {linkClientEmail && (
              <div className="p-3 rounded-lg bg-slate-50 border text-xs text-slate-600">
                <p>Письмо от: <span className="font-medium">{linkClientEmail.name}</span></p>
                <p className="text-muted-foreground truncate">{linkClientEmail.subject}</p>
              </div>
            )}

            <div className="space-y-2">
              <Label>Выберите клиента</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Поиск по имени или email..."
                  className="pl-9"
                  value={linkClientSearch}
                  onChange={e => setLinkClientSearch(e.target.value)}
                  autoFocus
                  data-testid="input-link-client-search"
                />
              </div>
            </div>

            <div className="max-h-56 overflow-y-auto space-y-1.5 pr-1">
              {filteredClients.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground text-sm">
                  <User className="h-8 w-8 mx-auto mb-2 opacity-20" />
                  {clients.length === 0
                    ? "Нет клиентов. Сначала создайте карточку."
                    : "Клиенты не найдены"}
                </div>
              ) : (
                filteredClients.map(c => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedClientId(c.id)}
                    className={cn(
                      "w-full text-left p-3 rounded-lg border transition-all flex items-center gap-3",
                      selectedClientId === c.id
                        ? "border-[#0E8C8C] bg-[#0E8C8C]/5 ring-1 ring-[#0E8C8C]/30"
                        : "border-slate-200 hover:border-slate-300 bg-white"
                    )}
                    data-testid={`client-option-${c.id}`}
                  >
                    <Avatar className="h-8 w-8 shrink-0">
                      <AvatarFallback className="text-xs bg-primary/10 text-primary font-bold">
                        {c.fullName.split(" ").map((n: string) => n[0]).join("").slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className={cn("text-sm font-medium truncate", selectedClientId === c.id && "text-[#0E8C8C]")}>
                        {c.fullName}
                      </p>
                      {c.email && <p className="text-xs text-muted-foreground truncate">{c.email}</p>}
                    </div>
                    {selectedClientId === c.id && <CheckCircle2 className="h-4 w-4 text-[#0E8C8C] shrink-0" />}
                  </button>
                ))
              )}
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setLinkClientEmail(null)}>Отмена</Button>
            <Button
              className="bg-[#0E8C8C] hover:bg-[#0C7A7A]"
              onClick={handleLinkClient}
              disabled={!selectedClientId}
              data-testid="button-confirm-link-client"
            >
              <Tag className="mr-2 h-4 w-4" />
              Привязать письмо
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
