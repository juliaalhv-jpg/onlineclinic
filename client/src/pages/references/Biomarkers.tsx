import { useState, useEffect } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { 
  Search, 
  Plus, 
  FileText, 
  Printer, 
  Save, 
  Send, 
  Trash2,
  Filter,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { BIOMARKERS_DB, ANALYSIS_TEMPLATES } from "@/lib/mockBiomarkers";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import BiomarkerDetailModal from "@/components/biomarkers/BiomarkerDetailModal";

export default function BiomarkersReference() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBiomarkers, setSelectedBiomarkers] = useState<number[]>([]);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [newTemplateName, setNewTemplateName] = useState("");
  const [viewBiomarkerId, setViewBiomarkerId] = useState<number | null>(null);

  const filteredBiomarkers = BIOMARKERS_DB.filter(b => 
    b.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    b.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleBiomarker = (id: number) => {
    if (selectedBiomarkers.includes(id)) {
      setSelectedBiomarkers(selectedBiomarkers.filter(bId => bId !== id));
    } else {
      setSelectedBiomarkers([...selectedBiomarkers, id]);
    }
  };

  const clearSelection = () => setSelectedBiomarkers([]);

  const handleSendToClient = () => {
    toast({
      title: "Отправлено клиенту",
      description: `Список из ${selectedBiomarkers.length} анализов отправлен в кабинет клиента.`,
    });
    clearSelection();
  };

  const handlePrintPDF = () => {
    toast({
      title: "PDF Сформирован",
      description: "Файл скачивается...",
    });
  };

  const handleSaveTemplate = () => {
    if (!newTemplateName) return;
    toast({
      title: "Шаблон сохранен",
      description: `Панель "${newTemplateName}" добавлена в справочник.`,
    });
    setIsSaveModalOpen(false);
    setNewTemplateName("");
  };

  useEffect(() => {
    // Parse query params manually since wouter doesn't have a built-in hook for this
    const searchParams = new URLSearchParams(window.location.search);
    const templateId = searchParams.get("template");
    
    if (templateId) {
      loadTemplate(templateId);
    }
  }, []);

  const loadTemplate = (templateId: string) => {
    const template = ANALYSIS_TEMPLATES.find(t => t.id === templateId);
    if (template) {
      setSelectedBiomarkers(template.biomarkers);
      toast({
        title: "Шаблон загружен",
        description: `Выбрано ${template.biomarkers.length} показателей из панели "${template.title}"`,
      });
    }
  };

  return (
    <MainLayout>
      <div className="h-[calc(100vh-100px)] flex flex-col gap-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Биомаркеры</h1>
            <p className="text-slate-500 mt-1">Конструктор списков анализов и лабораторных панелей</p>
          </div>
          
          <div className="flex gap-2">
            <Select onValueChange={loadTemplate}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Загрузить панель..." />
              </SelectTrigger>
              <SelectContent>
                {ANALYSIS_TEMPLATES.map(t => (
                  <SelectItem key={t.id} value={t.id}>{t.title}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex gap-6 flex-1 overflow-hidden">
          {/* Left Column: Biomarker List */}
          <div className="flex-1 flex flex-col bg-white rounded-xl border shadow-sm overflow-hidden">
            <div className="p-4 border-b space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <Input 
                  placeholder="Поиск биомаркера..." 
                  className="pl-9 bg-slate-50"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                {Array.from(new Set(BIOMARKERS_DB.map(b => b.category))).map(cat => (
                  <Badge key={cat} variant="outline" className="cursor-pointer hover:bg-slate-100 whitespace-nowrap">
                    {cat}
                  </Badge>
                ))}
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-2">
              <div className="grid grid-cols-1 gap-1">
                {filteredBiomarkers.map(b => (
                  <div 
                    key={b.id} 
                    className={`flex items-center justify-between p-3 rounded-lg transition-colors group ${selectedBiomarkers.includes(b.id) ? 'bg-emerald-50 border border-emerald-200' : 'hover:bg-slate-50 border border-transparent'}`}
                  >
                    <div className="flex items-center gap-3 flex-1 cursor-pointer" onClick={() => setViewBiomarkerId(b.id)}>
                      <Checkbox 
                        checked={selectedBiomarkers.includes(b.id)} 
                        onCheckedChange={() => toggleBiomarker(b.id)}
                        onClick={(e) => e.stopPropagation()}
                      />
                      <div>
                        <p className="font-medium text-sm text-slate-900 group-hover:text-primary transition-colors">{b.name}</p>
                        <p className="text-xs text-slate-500">{b.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                       <span className="text-xs font-semibold text-slate-700">{b.price} ₽</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Selected List (Shopping Cart Style) */}
          <div className="w-[400px] flex flex-col bg-slate-50 rounded-xl border shadow-sm overflow-hidden">
            <div className="p-4 border-b bg-white">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-bold text-lg">Список анализов</h3>
                <Badge variant="secondary" className="bg-slate-100 text-slate-900">{selectedBiomarkers.length}</Badge>
              </div>
              <p className="text-xs text-slate-500">Сформируйте список для отправки клиенту</p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {selectedBiomarkers.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 p-8 text-center border-2 border-dashed rounded-lg">
                  <FileText className="h-10 w-10 mb-2 opacity-20" />
                  <p className="text-sm">Список пуст</p>
                  <p className="text-xs mt-1">Выберите биомаркеры из списка слева</p>
                </div>
              ) : (
                selectedBiomarkers.map(id => {
                  const item = BIOMARKERS_DB.find(b => b.id === id);
                  if (!item) return null;
                  return (
                    <div key={id} className="p-3 bg-white rounded-lg border shadow-sm group space-y-2">
                      <div className="flex items-center justify-between">
                         <span className="text-sm font-medium">{item.name}</span>
                         <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => toggleBiomarker(id)}>
                           <Trash2 className="h-3 w-3" />
                         </Button>
                      </div>
                      <div className="text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded inline-block font-medium">
                         Оптимум: {item.optimalRange || "Не указан"}
                      </div>
                    </div>
                  );
                })
              )}
            </div>


            <div className="p-4 bg-white border-t space-y-3">
              <div className="flex justify-between text-sm font-medium">
                <span>Итого (примерно):</span>
                <span>{selectedBiomarkers.reduce((acc, id) => acc + (BIOMARKERS_DB.find(b => b.id === id)?.price || 0), 0)} ₽</span>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                 <Button variant="outline" className="w-full" onClick={() => setIsSaveModalOpen(true)} disabled={selectedBiomarkers.length === 0}>
                   <Save className="mr-2 h-4 w-4" /> Шаблон
                 </Button>
                 <Button variant="outline" className="w-full" onClick={handlePrintPDF} disabled={selectedBiomarkers.length === 0}>
                   <Printer className="mr-2 h-4 w-4" /> PDF
                 </Button>
              </div>
              <Button className="w-full bg-[#0E8C8C] hover:bg-[#0C7A7A]" onClick={handleSendToClient} disabled={selectedBiomarkers.length === 0}>
                <Send className="mr-2 h-4 w-4" /> Отправить клиенту
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Save Template Modal */}
      <Dialog open={isSaveModalOpen} onOpenChange={setIsSaveModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Сохранить как шаблон</DialogTitle>
            <DialogDescription>
              Создайте новую панель анализов из выбранных {selectedBiomarkers.length} показателей.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Название панели</Label>
              <Input 
                placeholder="Например: Расширенный чекап щитовидной железы" 
                value={newTemplateName}
                onChange={(e) => setNewTemplateName(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsSaveModalOpen(false)}>Отмена</Button>
            <Button onClick={handleSaveTemplate} className="bg-[#0E8C8C]">Сохранить</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <BiomarkerDetailModal 
         biomarkerId={viewBiomarkerId} 
         isOpen={!!viewBiomarkerId} 
         onClose={() => setViewBiomarkerId(null)} 
      />
    </MainLayout>
  );
}
