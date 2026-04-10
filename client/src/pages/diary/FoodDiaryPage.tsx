import { useState, useRef } from "react";
import { Link, useLocation } from "wouter";
import { 
  ChevronLeft, 
  Send, 
  Plus, 
  Calendar as CalendarIcon, 
  Utensils, 
  Coffee, 
  Moon, 
  Sun,
  Cookie,
  MessageSquare,
  Scale,
  Camera,
  Image as ImageIcon,
  X,
  Loader2,
  Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { DiaryEntry } from "@shared/schema";

interface MealInputProps {
  id: string;
  label: string;
  icon: any;
  iconColor: string;
  textValue: string;
  onTextChange: (val: string) => void;
  weightValue: string;
  onWeightChange: (val: string) => void;
  photoValue: string | null;
  onPhotoChange: (val: string | null) => void;
  placeholder: string;
}

const MealInput = ({ 
  id, 
  label, 
  icon: Icon, 
  iconColor, 
  textValue, 
  onTextChange,
  weightValue,
  onWeightChange,
  photoValue,
  onPhotoChange,
  placeholder
}: MealInputProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showDetails, setShowDetails] = useState(!!weightValue || !!photoValue);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      try {
        const formData = new FormData();
        formData.append("photo", file);
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
          credentials: "include",
        });
        if (!res.ok) throw new Error("Upload failed");
        const { url } = await res.json();
        onPhotoChange(url);
      } catch {
        onPhotoChange(null);
      } finally {
        setIsUploading(false);
      }
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label htmlFor={id} className="flex items-center gap-2 text-base">
          <Icon className={`h-4 w-4 ${iconColor}`} /> {label}
        </Label>
      </div>
      
      <Textarea 
        id={id} 
        placeholder={placeholder}
        value={textValue}
        onChange={(e) => onTextChange(e.target.value)}
        className="min-h-[80px] resize-none focus-visible:ring-1"
      />

      <div className="flex items-center gap-2">
         <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className={`h-8 gap-2 text-xs ${weightValue || photoValue ? 'border-[#0E8C8C] text-[#0E8C8C] bg-emerald-50' : 'text-slate-500'}`}>
                {weightValue || photoValue ? (
                  <>
                    {weightValue && <span className="flex items-center gap-1"><Scale className="h-3 w-3" /> {weightValue}</span>}
                    {photoValue && <span className="flex items-center gap-1"><ImageIcon className="h-3 w-3" /> Фото</span>}
                  </>
                ) : (
                  <>
                    <Plus className="h-3 w-3" /> Добавить фото и вес
                  </>
                )}
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Icon className={`h-5 w-5 ${iconColor}`} />
                  {label}: Детали порции
                </DialogTitle>
              </DialogHeader>
              <div className="grid gap-6 py-4">
                <div className="space-y-2">
                  <Label htmlFor={`${id}-weight`} className="flex items-center gap-2">
                    <Scale className="h-4 w-4 text-slate-500" /> Вес порции
                  </Label>
                  <div className="flex items-center gap-2">
                    <Input 
                      id={`${id}-weight`}
                      placeholder="Например: 250 г" 
                      value={weightValue}
                      onChange={(e) => onWeightChange(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Camera className="h-4 w-4 text-slate-500" /> Фото еды
                  </Label>
                  
                  {isUploading ? (
                    <div className="border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center text-slate-400">
                      <Loader2 className="h-8 w-8 mb-2 animate-spin" />
                      <span className="text-sm">Загрузка...</span>
                    </div>
                  ) : photoValue ? (
                    <div className="relative rounded-lg overflow-hidden border bg-slate-100 aspect-video group">
                      <img src={photoValue} alt="Meal" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Button variant="destructive" size="sm" onClick={() => onPhotoChange(null)}>
                          <X className="h-4 w-4 mr-2" /> Удалить
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div 
                      className="border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center text-slate-400 hover:bg-slate-50 hover:border-slate-300 transition-colors cursor-pointer"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Camera className="h-8 w-8 mb-2" />
                      <span className="text-sm">Нажмите, чтобы загрузить фото</span>
                    </div>
                  )}
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button">Готово</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
         </Dialog>
      </div>
    </div>
  );
};

export default function FoodDiaryPage() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const [isCreating, setIsCreating] = useState(false);

  const { data: entries = [], isLoading } = useQuery<DiaryEntry[]>({
    queryKey: ["/api/diary/client/pat-1"],
  });

  const createEntryMutation = useMutation({
    mutationFn: async (data: any) => {
      await apiRequest("POST", "/api/diary", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/diary/client/pat-1"] });
      setIsCreating(false);
      setFormData({
        date: new Date().toISOString().split('T')[0],
        breakfast: "",
        breakfastWeight: "",
        breakfastPhoto: null,
        lunch: "",
        lunchWeight: "",
        lunchPhoto: null,
        dinner: "",
        dinnerWeight: "",
        dinnerPhoto: null,
        drinks: "",
        snacks: "",
        snacksWeight: "",
        snacksPhoto: null,
        comments: "",
        symptoms: [],
      });
      toast({
        title: "Дневник отправлен",
        description: "Ваш дневник питания успешно сохранен и отправлен специалисту.",
      });
    },
  });

  const SYMPTOM_OPTIONS = [
    "Вздутие живота", "Изжога", "Тошнота", "Боль в животе",
    "Усталость", "Головная боль", "Нарушение сна", "Раздражительность",
    "Запор", "Диарея", "Сыпь", "Ломота в суставах",
  ];

  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    breakfast: "",
    breakfastWeight: "",
    breakfastPhoto: null as string | null,
    lunch: "",
    lunchWeight: "",
    lunchPhoto: null as string | null,
    dinner: "",
    dinnerWeight: "",
    dinnerPhoto: null as string | null,
    drinks: "",
    snacks: "",
    snacksWeight: "",
    snacksPhoto: null as string | null,
    comments: "",
    symptoms: [] as string[],
  });

  const toggleSymptom = (symptom: string) => {
    setFormData(prev => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom)
        ? prev.symptoms.filter(s => s !== symptom)
        : [...prev.symptoms, symptom],
    }));
  };

  const handleSubmit = () => {
    if (!formData.date) {
      toast({
        title: "Ошибка",
        description: "Пожалуйста, выберите дату",
        variant: "destructive"
      });
      return;
    }

    const portionWeights: { mealType: string; weight: string }[] = [];
    if (formData.breakfastWeight) portionWeights.push({ mealType: 'breakfast', weight: formData.breakfastWeight });
    if (formData.lunchWeight) portionWeights.push({ mealType: 'lunch', weight: formData.lunchWeight });
    if (formData.dinnerWeight) portionWeights.push({ mealType: 'dinner', weight: formData.dinnerWeight });
    if (formData.snacksWeight) portionWeights.push({ mealType: 'snacks', weight: formData.snacksWeight });

    const mealPhotos: { mealType: string; url: string }[] = [];
    if (formData.breakfastPhoto) mealPhotos.push({ mealType: 'breakfast', url: formData.breakfastPhoto });
    if (formData.lunchPhoto) mealPhotos.push({ mealType: 'lunch', url: formData.lunchPhoto });
    if (formData.dinnerPhoto) mealPhotos.push({ mealType: 'dinner', url: formData.dinnerPhoto });
    if (formData.snacksPhoto) mealPhotos.push({ mealType: 'snacks', url: formData.snacksPhoto });

    createEntryMutation.mutate({
      clientId: "pat-1",
      clientName: "Текущий Клиент",
      date: formData.date,
      breakfast: formData.breakfast,
      lunch: formData.lunch,
      dinner: formData.dinner,
      drinks: formData.drinks,
      snacks: formData.snacks,
      comments: formData.comments,
      symptoms: formData.symptoms,
      portionWeights,
      mealPhotos
    });
  };

  const getMealPhoto = (entry: DiaryEntry, type: string) => {
    return (entry.mealPhotos as any[])?.find((p: any) => p.mealType === type)?.url;
  };

  const getMealWeight = (entry: DiaryEntry, type: string) => {
    return (entry.portionWeights as any[])?.find((p: any) => p.mealType === type)?.weight;
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <div className="sticky top-0 z-10 bg-white border-b px-4 h-16 flex items-center justify-between">
        <Button variant="ghost" size="sm" onClick={() => setLocation("/dashboard/client")}>
          <ChevronLeft className="mr-1 h-5 w-5" />
          Назад
        </Button>
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center">
            <Utensils className="h-4 w-4" />
          </div>
          <span className="font-semibold text-slate-900">Дневник питания</span>
        </div>
        <div className="w-20"></div>
      </div>

      <main className="flex-1 max-w-3xl w-full mx-auto p-4 md:p-8 space-y-6">
        
        {!isCreating ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">История записей</h1>
                <p className="text-slate-500">Ваши отчеты по питанию для специалиста</p>
              </div>
              <Button onClick={() => setIsCreating(true)} className="bg-[#0E8C8C] hover:bg-[#0C7A7A]">
                <Plus className="mr-2 h-4 w-4" />
                Заполнить новый
              </Button>
            </div>

            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : (
              <div className="grid gap-6">
                {entries.length === 0 ? (
                  <div className="text-center py-12 text-slate-400 bg-white rounded-xl border border-dashed">
                    <Utensils className="h-12 w-12 mx-auto mb-3 opacity-20" />
                    <p>У вас пока нет записей в дневнике питания.</p>
                  </div>
                ) : (
                  entries.map((entry) => (
                    <div key={entry.id} className="space-y-4">
                      <Card className="overflow-hidden hover:shadow-md transition-shadow">
                        <CardHeader className="bg-slate-50/50 border-b py-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <CalendarIcon className="h-4 w-4 text-slate-500" />
                              <span className="font-medium">{new Date(entry.date).toLocaleDateString('ru-RU', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                            </div>
                            <span className="text-xs text-slate-400">Отправлено</span>
                          </div>
                        </CardHeader>
                        <CardContent className="p-4 grid gap-4 sm:grid-cols-2">
                          <div className="space-y-2">
                            <div className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-1">
                              <Sun className="h-3 w-3" /> Завтрак
                            </div>
                            <p className="text-sm">{entry.breakfast || "—"}</p>
                            {(getMealPhoto(entry, 'breakfast') || getMealWeight(entry, 'breakfast')) && (
                              <div className="flex gap-2 mt-1">
                                {getMealPhoto(entry, 'breakfast') && (
                                  <img src={getMealPhoto(entry, 'breakfast')} className="h-12 w-12 rounded object-cover border" alt="Завтрак" />
                                )}
                                {getMealWeight(entry, 'breakfast') && (
                                  <span className="text-xs bg-slate-100 px-2 py-1 rounded self-start flex items-center gap-1">
                                    <Scale className="h-3 w-3" /> {getMealWeight(entry, 'breakfast')}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                          <div className="space-y-2">
                            <div className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-1">
                              <Sun className="h-3 w-3" /> Обед
                            </div>
                            <p className="text-sm">{entry.lunch || "—"}</p>
                            {(getMealPhoto(entry, 'lunch') || getMealWeight(entry, 'lunch')) && (
                              <div className="flex gap-2 mt-1">
                                {getMealPhoto(entry, 'lunch') && (
                                  <img src={getMealPhoto(entry, 'lunch')} className="h-12 w-12 rounded object-cover border" alt="Обед" />
                                )}
                                {getMealWeight(entry, 'lunch') && (
                                  <span className="text-xs bg-slate-100 px-2 py-1 rounded self-start flex items-center gap-1">
                                    <Scale className="h-3 w-3" /> {getMealWeight(entry, 'lunch')}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                          <div className="space-y-2">
                            <div className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-1">
                              <Moon className="h-3 w-3" /> Ужин
                            </div>
                            <p className="text-sm">{entry.dinner || "—"}</p>
                            {(getMealPhoto(entry, 'dinner') || getMealWeight(entry, 'dinner')) && (
                              <div className="flex gap-2 mt-1">
                                {getMealPhoto(entry, 'dinner') && (
                                  <img src={getMealPhoto(entry, 'dinner')} className="h-12 w-12 rounded object-cover border" alt="Ужин" />
                                )}
                                {getMealWeight(entry, 'dinner') && (
                                  <span className="text-xs bg-slate-100 px-2 py-1 rounded self-start flex items-center gap-1">
                                    <Scale className="h-3 w-3" /> {getMealWeight(entry, 'dinner')}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                          <div className="space-y-2">
                            <div className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-1">
                              <Cookie className="h-3 w-3" /> Перекусы
                            </div>
                            <p className="text-sm">{entry.snacks || "—"}</p>
                            {(getMealPhoto(entry, 'snacks') || getMealWeight(entry, 'snacks')) && (
                              <div className="flex gap-2 mt-1">
                                {getMealPhoto(entry, 'snacks') && (
                                  <img src={getMealPhoto(entry, 'snacks')} className="h-12 w-12 rounded object-cover border" alt="Перекусы" />
                                )}
                                {getMealWeight(entry, 'snacks') && (
                                  <span className="text-xs bg-slate-100 px-2 py-1 rounded self-start flex items-center gap-1">
                                    <Scale className="h-3 w-3" /> {getMealWeight(entry, 'snacks')}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                          {(entry.drinks || entry.comments) && (
                            <div className="col-span-full border-t pt-3 mt-1 grid sm:grid-cols-2 gap-4">
                               {entry.drinks && (
                                 <div className="space-y-1">
                                   <div className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-1">
                                     <Coffee className="h-3 w-3" /> Напитки
                                   </div>
                                   <p className="text-sm">{entry.drinks}</p>
                                 </div>
                               )}
                               {entry.comments && (
                                 <div className="space-y-1">
                                   <div className="text-xs font-semibold text-muted-foreground uppercase">Комментарии</div>
                                   <p className="text-sm italic text-slate-600">{entry.comments}</p>
                                 </div>
                               )}
                            </div>
                          )}
                          {(entry.symptoms as string[] | null)?.length > 0 && (
                            <div className="col-span-full border-t pt-3 mt-1">
                              <div className="text-xs font-semibold text-amber-700 uppercase flex items-center gap-1 mb-2">
                                <Activity className="h-3 w-3" /> Симптомы
                              </div>
                              <div className="flex flex-wrap gap-1">
                                {(entry.symptoms as string[]).map(s => (
                                  <span key={s} className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full text-xs">{s}</span>
                                ))}
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>

                      {entry.specialistAnalysis && (
                        <div className="ml-4 md:ml-8 relative">
                           <div className="absolute top-0 left-[-24px] md:left-[-32px] h-full w-0.5 bg-slate-200" />
                           <div className="absolute top-6 left-[-27px] md:left-[-35px] h-2 w-2 rounded-full bg-slate-300 ring-4 ring-slate-50" />
                           
                           <Card className="bg-emerald-50/50 border-emerald-100">
                             <CardHeader className="py-3 px-4 border-b border-emerald-100/50">
                               <div className="flex items-center gap-2">
                                 <div className="h-6 w-6 rounded-full bg-[#0E8C8C] flex items-center justify-center">
                                   <MessageSquare className="h-3 w-3 text-white" />
                                 </div>
                                 <span className="font-semibold text-sm text-[#0E8C8C]">Комментарий специалиста</span>
                               </div>
                             </CardHeader>
                             <CardContent className="p-4 text-sm text-slate-700 whitespace-pre-line">
                               {entry.specialistAnalysis}
                             </CardContent>
                           </Card>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-slate-900">Новая запись</h1>
              <Button variant="ghost" onClick={() => setIsCreating(false)}>Отмена</Button>
            </div>

            <Card>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="date">Дата / День недели</Label>
                  <Input 
                    id="date" 
                    type="date" 
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>

                <div className="space-y-6">
                  <MealInput 
                    id="breakfast"
                    label="ЗАВТРАК"
                    icon={Sun}
                    iconColor="text-orange-500"
                    placeholder="Что вы ели на завтрак?"
                    textValue={formData.breakfast}
                    onTextChange={(val) => setFormData({...formData, breakfast: val})}
                    weightValue={formData.breakfastWeight}
                    onWeightChange={(val) => setFormData({...formData, breakfastWeight: val})}
                    photoValue={formData.breakfastPhoto}
                    onPhotoChange={(val) => setFormData({...formData, breakfastPhoto: val})}
                  />

                  <MealInput 
                    id="lunch"
                    label="ОБЕД"
                    icon={Sun}
                    iconColor="text-yellow-500"
                    placeholder="Что вы ели на обед?"
                    textValue={formData.lunch}
                    onTextChange={(val) => setFormData({...formData, lunch: val})}
                    weightValue={formData.lunchWeight}
                    onWeightChange={(val) => setFormData({...formData, lunchWeight: val})}
                    photoValue={formData.lunchPhoto}
                    onPhotoChange={(val) => setFormData({...formData, lunchPhoto: val})}
                  />

                  <MealInput 
                    id="dinner"
                    label="УЖИН"
                    icon={Moon}
                    iconColor="text-indigo-500"
                    placeholder="Что вы ели на ужин?"
                    textValue={formData.dinner}
                    onTextChange={(val) => setFormData({...formData, dinner: val})}
                    weightValue={formData.dinnerWeight}
                    onWeightChange={(val) => setFormData({...formData, dinnerWeight: val})}
                    photoValue={formData.dinnerPhoto}
                    onPhotoChange={(val) => setFormData({...formData, dinnerPhoto: val})}
                  />

                  <MealInput 
                    id="snacks"
                    label="ПЕРЕКУСЫ"
                    icon={Cookie}
                    iconColor="text-amber-600"
                    placeholder="Были ли перекусы?"
                    textValue={formData.snacks}
                    onTextChange={(val) => setFormData({...formData, snacks: val})}
                    weightValue={formData.snacksWeight}
                    onWeightChange={(val) => setFormData({...formData, snacksWeight: val})}
                    photoValue={formData.snacksPhoto}
                    onPhotoChange={(val) => setFormData({...formData, snacksPhoto: val})}
                  />
                  
                  <Separator />

                  <div className="space-y-2">
                    <Label htmlFor="drinks" className="flex items-center gap-2">
                      <Coffee className="h-4 w-4 text-blue-500" /> НАПИТКИ
                    </Label>
                    <Input 
                      id="drinks" 
                      placeholder="Вода, чай, кофе..."
                      value={formData.drinks}
                      onChange={(e) => setFormData({...formData, drinks: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="comments">КОММЕНТАРИИ</Label>
                    <Textarea 
                      id="comments" 
                      placeholder="Самочувствие, уровень энергии..."
                      value={formData.comments}
                      onChange={(e) => setFormData({...formData, comments: e.target.value})}
                    />
                  </div>

                  <div className="space-y-3 p-4 bg-amber-50/60 rounded-lg border border-amber-100">
                    <Label className="flex items-center gap-2 text-amber-800">
                      <Activity className="h-4 w-4" />
                      СИМПТОМЫ ЗА ДЕНЬ
                    </Label>
                    <p className="text-xs text-amber-700/80">Отметьте симптомы, которые вы заметили сегодня:</p>
                    <div className="flex flex-wrap gap-2">
                      {SYMPTOM_OPTIONS.map((symptom) => (
                        <button
                          key={symptom}
                          type="button"
                          onClick={() => toggleSymptom(symptom)}
                          className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                            formData.symptoms.includes(symptom)
                              ? "bg-amber-500 text-white border-amber-500"
                              : "bg-white text-amber-800 border-amber-200 hover:border-amber-400"
                          }`}
                        >
                          {symptom}
                        </button>
                      ))}
                    </div>
                    {formData.symptoms.length > 0 && (
                      <p className="text-xs text-amber-700">
                        Выбрано: {formData.symptoms.join(", ")}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-4">
                  <Button 
                    className="w-full bg-[#0E8C8C] hover:bg-[#0C7A7A] h-12 text-lg" 
                    onClick={handleSubmit}
                    disabled={createEntryMutation.isPending}
                  >
                    {createEntryMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Отправить <Send className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
