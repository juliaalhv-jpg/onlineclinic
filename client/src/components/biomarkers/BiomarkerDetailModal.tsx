import { useState, useEffect } from "react";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BIOMARKERS_DB, BiomarkerDetail } from "@/lib/mockBiomarkers";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { 
  Info, 
  Activity, 
  ArrowDownCircle, 
  ArrowUpCircle, 
  Pill, 
  Link as LinkIcon,
  Pencil,
  Save,
  X
} from "lucide-react";

interface BiomarkerDetailModalProps {
  biomarkerId: number | null;
  isOpen: boolean;
  onClose: () => void;
}

// Simple in-memory storage for session edits
const sessionOverrides: Record<number, Partial<BiomarkerDetail>> = {};

export default function BiomarkerDetailModal({ biomarkerId, isOpen, onClose }: BiomarkerDetailModalProps) {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<BiomarkerDetail | null>(null);

  useEffect(() => {
    if (biomarkerId) {
      const baseData = BIOMARKERS_DB.find(b => b.id === biomarkerId);
      if (baseData) {
        setFormData({ ...baseData, ...sessionOverrides[biomarkerId] });
      }
      setIsEditing(false);
    }
  }, [biomarkerId, isOpen]);

  const handleSave = () => {
    if (formData && biomarkerId) {
      sessionOverrides[biomarkerId] = formData;
      setIsEditing(false);
      toast({
        title: "Изменения сохранены",
        description: `Информация о биомаркере "${formData.name}" обновлена.`,
      });
    }
  };

  const handleCancel = () => {
    if (biomarkerId) {
      const baseData = BIOMARKERS_DB.find(b => b.id === biomarkerId);
      if (baseData) {
        setFormData({ ...baseData, ...sessionOverrides[biomarkerId] });
      }
    }
    setIsEditing(false);
  };

  const updateField = (field: keyof BiomarkerDetail, value: string) => {
    if (formData) {
      setFormData({ ...formData, [field]: value });
    }
  };

  if (!formData) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      if (!open) setIsEditing(false);
      onClose();
    }}>
      <DialogContent className="max-w-4xl h-[80vh] flex flex-col p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-2 border-b bg-muted/10">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
               <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                 <Activity className="h-6 w-6" />
               </div>
               <div>
                 <DialogTitle className="text-2xl font-bold text-slate-900">{formData.name}</DialogTitle>
                 <p className="text-slate-500 text-sm mt-1">{formData.category} • {formData.unit}</p>
               </div>
            </div>
            
            <div className="flex gap-2">
              {isEditing ? (
                <>
                  <Button variant="outline" size="sm" onClick={handleCancel}>
                    <X className="h-4 w-4 mr-2" />
                    Отмена
                  </Button>
                  <Button size="sm" onClick={handleSave} className="bg-[#0E8C8C] hover:bg-[#0C7A7A]">
                    <Save className="h-4 w-4 mr-2" />
                    Сохранить
                  </Button>
                </>
              ) : (
                <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                  <Pencil className="h-4 w-4 mr-2" />
                  Редактировать
                </Button>
              )}
            </div>
          </div>
        </DialogHeader>

        <Tabs defaultValue="discussion" className="flex-1 flex flex-col overflow-hidden">
          <div className="px-6 pt-4 border-b">
            <TabsList className="w-full justify-start h-10 bg-transparent p-0 space-x-6 overflow-x-auto scrollbar-none">
              <TabsTrigger value="discussion" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 px-0">
                Обсуждение
              </TabsTrigger>
              <TabsTrigger value="ranges" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 px-0">
                Диапазоны
              </TabsTrigger>
              <TabsTrigger value="low" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 px-0">
                Низкий
              </TabsTrigger>
              <TabsTrigger value="high" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 px-0">
                Высокий
              </TabsTrigger>
              <TabsTrigger value="drugs" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 px-0">
                Влияние лекарств
              </TabsTrigger>
              <TabsTrigger value="combinations" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 px-0">
                Сочетания
              </TabsTrigger>
            </TabsList>
          </div>

          <ScrollArea className="flex-1 p-6 bg-slate-50/50">
             <TabsContent value="discussion" className="mt-0 space-y-4">
                <div className="prose prose-slate max-w-none">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Info className="h-5 w-5 text-primary" />
                    Фон и Общая информация
                  </h3>
                  {isEditing ? (
                    <Textarea 
                      value={formData.description || ""} 
                      onChange={(e) => updateField('description', e.target.value)}
                      className="min-h-[200px] bg-white"
                      placeholder="Введите описание биомаркера..."
                    />
                  ) : (
                    <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                      {formData.description || "Информация о показателе уточняется..."}
                    </p>
                  )}
                </div>
             </TabsContent>

             <TabsContent value="ranges" className="mt-0 space-y-4">
                <div className="prose prose-slate max-w-none">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Activity className="h-5 w-5 text-emerald-600" />
                    Оптимальный функциональный диапазон
                  </h3>
                  {isEditing ? (
                    <Textarea 
                      value={formData.optimalRange || ""} 
                      onChange={(e) => updateField('optimalRange', e.target.value)}
                      className="min-h-[100px] bg-white"
                      placeholder="Введите оптимальный диапазон..."
                    />
                  ) : (
                    <>
                      <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-lg">
                        <p className="text-emerald-800 font-medium whitespace-pre-wrap">
                           {formData.optimalRange || "Данные не указаны"}
                        </p>
                      </div>
                      <p className="text-sm text-slate-500 mt-2">
                        * Оптимальные значения могут отличаться от лабораторных референсов и направлены на профилактику заболеваний.
                      </p>
                    </>
                  )}
                </div>
             </TabsContent>

             <TabsContent value="low" className="mt-0 space-y-4">
                <div className="prose prose-slate max-w-none">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <ArrowDownCircle className="h-5 w-5 text-blue-600" />
                    Причины понижения
                  </h3>
                  {isEditing ? (
                    <Textarea 
                      value={formData.lowMeaning || ""} 
                      onChange={(e) => updateField('lowMeaning', e.target.value)}
                      className="min-h-[200px] bg-white"
                      placeholder="Опишите причины понижения показателя..."
                    />
                  ) : (
                    <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                      {formData.lowMeaning || "Нет данных о клиническом значении низких показателей."}
                    </p>
                  )}
                </div>
             </TabsContent>

             <TabsContent value="high" className="mt-0 space-y-4">
                <div className="prose prose-slate max-w-none">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <ArrowUpCircle className="h-5 w-5 text-red-600" />
                    Причины повышения
                  </h3>
                  {isEditing ? (
                    <Textarea 
                      value={formData.highMeaning || ""} 
                      onChange={(e) => updateField('highMeaning', e.target.value)}
                      className="min-h-[200px] bg-white"
                      placeholder="Опишите причины повышения показателя..."
                    />
                  ) : (
                    <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                      {formData.highMeaning || "Нет данных о клиническом значении высоких показателей."}
                    </p>
                  )}
                </div>
             </TabsContent>

             <TabsContent value="drugs" className="mt-0 space-y-4">
                <div className="prose prose-slate max-w-none">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Pill className="h-5 w-5 text-purple-600" />
                    Влияние лекарственных препаратов
                  </h3>
                  {isEditing ? (
                    <Textarea 
                      value={formData.drugInfluence || ""} 
                      onChange={(e) => updateField('drugInfluence', e.target.value)}
                      className="min-h-[200px] bg-white"
                      placeholder="Опишите влияние лекарств..."
                    />
                  ) : (
                    <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                      {formData.drugInfluence || "Влияние лекарств не описано."}
                    </p>
                  )}
                </div>
             </TabsContent>
             
             <TabsContent value="combinations" className="mt-0 space-y-4">
                <div className="prose prose-slate max-w-none">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <LinkIcon className="h-5 w-5 text-orange-600" />
                    Клинические ассоциации
                  </h3>
                  {isEditing ? (
                    <Textarea 
                      value={formData.combinations || ""} 
                      onChange={(e) => updateField('combinations', e.target.value)}
                      className="min-h-[200px] bg-white"
                      placeholder="Опишите важные комбинации..."
                    />
                  ) : (
                    <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                      {formData.combinations || "Нет данных о сочетаниях."}
                    </p>
                  )}
                </div>
             </TabsContent>
          </ScrollArea>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
