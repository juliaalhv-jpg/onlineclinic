import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BIOMARKERS_DB, BiomarkerDetail } from "@/lib/mockBiomarkers";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Info, 
  Activity, 
  ArrowDownCircle, 
  ArrowUpCircle, 
  Pill, 
  Link as LinkIcon 
} from "lucide-react";

interface BiomarkerDetailModalProps {
  biomarkerId: number | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function BiomarkerDetailModal({ biomarkerId, isOpen, onClose }: BiomarkerDetailModalProps) {
  const biomarker = BIOMARKERS_DB.find(b => b.id === biomarkerId);

  if (!biomarker) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[80vh] flex flex-col p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-2 border-b bg-muted/10">
          <div className="flex items-start gap-4">
             <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
               <Activity className="h-6 w-6" />
             </div>
             <div>
               <DialogTitle className="text-2xl font-bold text-slate-900">{biomarker.name}</DialogTitle>
               <p className="text-slate-500 text-sm mt-1">{biomarker.category} • {biomarker.unit}</p>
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
                  <p className="text-slate-600 leading-relaxed">
                    {biomarker.description || "Информация о показателе уточняется..."}
                  </p>
                </div>
             </TabsContent>

             <TabsContent value="ranges" className="mt-0 space-y-4">
                <div className="prose prose-slate max-w-none">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Activity className="h-5 w-5 text-emerald-600" />
                    Оптимальный функциональный диапазон
                  </h3>
                  <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-lg">
                    <p className="text-emerald-800 font-medium">
                       {biomarker.optimalRange || "Данные не указаны"}
                    </p>
                  </div>
                  <p className="text-sm text-slate-500 mt-2">
                    * Оптимальные значения могут отличаться от лабораторных референсов и направлены на профилактику заболеваний.
                  </p>
                </div>
             </TabsContent>

             <TabsContent value="low" className="mt-0 space-y-4">
                <div className="prose prose-slate max-w-none">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <ArrowDownCircle className="h-5 w-5 text-blue-600" />
                    Причины понижения
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {biomarker.lowMeaning || "Нет данных о клиническом значении низких показателей."}
                  </p>
                </div>
             </TabsContent>

             <TabsContent value="high" className="mt-0 space-y-4">
                <div className="prose prose-slate max-w-none">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <ArrowUpCircle className="h-5 w-5 text-red-600" />
                    Причины повышения
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {biomarker.highMeaning || "Нет данных о клиническом значении высоких показателей."}
                  </p>
                </div>
             </TabsContent>

             <TabsContent value="drugs" className="mt-0 space-y-4">
                <div className="prose prose-slate max-w-none">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Pill className="h-5 w-5 text-purple-600" />
                    Влияние лекарственных препаратов
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {biomarker.drugInfluence || "Влияние лекарств не описано."}
                  </p>
                </div>
             </TabsContent>
             
             <TabsContent value="combinations" className="mt-0 space-y-4">
                <div className="prose prose-slate max-w-none">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <LinkIcon className="h-5 w-5 text-orange-600" />
                    Клинические ассоциации
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {biomarker.combinations || "Нет данных о сочетаниях."}
                  </p>
                </div>
             </TabsContent>
          </ScrollArea>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
