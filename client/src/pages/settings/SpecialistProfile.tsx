import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Upload, X, Save, User as UserIcon, GraduationCap, Award, Target, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";

const SPECIALIZATIONS = [
  "Кардиометаболический",
  "Детокс",
  "Здоровье желудочно-кишечного тракта",
  "Здоровье иммунной системы",
  "Мужское здоровье",
  "Питание",
  "Щитовидная железа",
  "Женское здоровье",
  "БЗГТ",
  "Менопауза",
  "Подготовка к беременности"
];

export default function SpecialistProfile() {
  const { toast } = useToast();
  const { user } = useAuth();

  const [fullName, setFullName] = useState(user?.name || "");
  const [phone, setPhone] = useState("");
  const [telegram, setTelegram] = useState("");
  const [address, setAddress] = useState("");

  const [diploma, setDiploma] = useState<File | null>(null);
  const [certificates, setCertificates] = useState<File[]>([]);
  const [selectedSpecs, setSelectedSpecs] = useState<string[]>([]);

  const handleDiplomaUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setDiploma(e.target.files[0]);
    }
  };

  const handleCertUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      if (certificates.length + newFiles.length > 10) {
        toast({ title: "Лимит превышен", description: "Можно загрузить не более 10 сертификатов", variant: "destructive" });
        return;
      }
      setCertificates([...certificates, ...newFiles]);
    }
  };

  const removeCert = (index: number) => {
    setCertificates(certificates.filter((_, i) => i !== index));
  };

  const toggleSpec = (spec: string) => {
    setSelectedSpecs(prev =>
      prev.includes(spec) ? prev.filter(s => s !== spec) : [...prev, spec]
    );
  };

  const handleSave = () => {
    toast({ title: "Профиль обновлён", description: "Ваши данные успешно сохранены" });
  };

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto space-y-8 pb-12">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Личный кабинет специалиста</h1>
            <p className="text-muted-foreground mt-1">Управление вашими профессиональными данными и квалификацией</p>
          </div>
          <Button onClick={handleSave} className="shadow-lg shadow-primary/20">
            <Save className="mr-2 h-4 w-4" />
            Сохранить изменения
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserIcon className="h-5 w-5 text-primary" />
                Основные данные
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4" autoComplete="off">
              <div className="grid gap-2">
                <Label htmlFor="fullname">Фамилия Имя Отчество</Label>
                <Input
                  id="fullname"
                  placeholder="Иванова Анна Сергеевна"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  autoComplete="off"
                  data-testid="input-profile-fullname"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="profile-phone">Телефон</Label>
                <Input
                  id="profile-phone"
                  type="tel"
                  placeholder="+7 (999) 000-00-00"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  autoComplete="off"
                  data-testid="input-profile-phone"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="profile-telegram">Ник в Telegram</Label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-muted-foreground text-sm">@</span>
                  <Input
                    id="profile-telegram"
                    className="pl-7"
                    placeholder="username"
                    value={telegram}
                    onChange={(e) => setTelegram(e.target.value)}
                    autoComplete="off"
                    data-testid="input-profile-telegram"
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="profile-address">Адрес практики / Город</Label>
                <Input
                  id="profile-address"
                  placeholder="г. Москва"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  autoComplete="off"
                  data-testid="input-profile-address"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Специализация
              </CardTitle>
              <CardDescription>Выберите ваши ключевые направления работы</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-3">
                {SPECIALIZATIONS.map((spec) => (
                  <div key={spec} className="flex items-center space-x-3">
                    <Checkbox
                      id={spec}
                      checked={selectedSpecs.includes(spec)}
                      onCheckedChange={() => toggleSpec(spec)}
                    />
                    <label
                      htmlFor={spec}
                      className="text-sm font-medium leading-none cursor-pointer peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {spec}
                    </label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-primary" />
              Профессиональные документы
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="space-y-4">
              <Label className="text-base font-semibold">Диплом врача или нутрициолога</Label>
              <div className="flex items-center gap-4">
                <div className="flex-1 border-2 border-dashed rounded-lg p-6 text-center hover:bg-muted/50 transition-colors relative min-h-[100px] flex flex-col justify-center">
                  <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleDiplomaUpload} accept=".pdf,.jpg,.jpeg,.png" />
                  {diploma ? (
                    <div className="flex items-center justify-center gap-2 text-primary font-medium">
                      <GraduationCap className="h-5 w-5" />
                      {diploma.name}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">Нажмите для загрузки или перетащите файл</p>
                    </div>
                  )}
                </div>
                {diploma && (
                  <Button variant="ghost" size="icon" onClick={() => setDiploma(null)}>
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-base font-semibold">Сертификаты повышения квалификации</Label>
                <Badge variant="secondary">{certificates.length} из 10</Badge>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {certificates.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg bg-muted/30 group">
                    <div className="flex items-center gap-2 overflow-hidden">
                      <Award className="h-4 w-4 text-primary shrink-0" />
                      <span className="text-sm truncate">{file.name}</span>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => removeCert(index)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                {certificates.length < 10 && (
                  <div className="border-2 border-dashed rounded-lg p-4 text-center hover:bg-muted/50 transition-colors relative h-[54px] flex items-center justify-center cursor-pointer">
                    <input type="file" multiple className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleCertUpload} accept=".pdf,.jpg,.jpeg,.png" />
                    <Plus className="h-5 w-5 text-muted-foreground" />
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
