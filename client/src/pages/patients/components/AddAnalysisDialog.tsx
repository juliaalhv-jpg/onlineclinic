import { useState, useMemo, useEffect } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { 
  Search, 
  Printer, 
  Mail, 
  UploadCloud, 
  FileText, 
  FlaskConical,
  X,
  Plus
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { BIOMARKERS_DB, ANALYSIS_TEMPLATES } from "@/lib/mockBiomarkers";

interface AddAnalysisDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  clientName: string;
}

export function AddAnalysisDialog({ open, onOpenChange, clientName }: AddAnalysisDialogProps) {
  const { toast } = useToast();
  const [selectedPanels, setSelectedPanels] = useState<string[]>([]);
  const [selectedBiomarkers, setSelectedBiomarkers] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [note, setNote] = useState("");

  // Helper to toggle selection
  const togglePanel = (id: string) => {
    setSelectedPanels(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const toggleBiomarker = (id: number) => {
    setSelectedBiomarkers(prev => 
      prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]
    );
  };

  // Derived state
  const selectedPanelObjects = ANALYSIS_TEMPLATES.filter(t => selectedPanels.includes(t.id));
  const selectedBiomarkerObjects = BIOMARKERS_DB.filter(b => selectedBiomarkers.includes(b.id));

  // Calculate total price
  const panelCost = selectedPanelObjects.reduce((acc, panel) => {
    const panelBiomarkers = BIOMARKERS_DB.filter(b => panel.biomarkers.includes(b.id));
    const cost = panelBiomarkers.reduce((sum, b) => sum + b.price, 0);
    return acc + cost;
  }, 0);

  const individualCost = selectedBiomarkerObjects.reduce((acc, b) => acc + b.price, 0);
  const totalCost = panelCost + individualCost;
  const totalCount = selectedPanels.length + selectedBiomarkers.length;

  // Filtering for search
  const filteredPanels = ANALYSIS_TEMPLATES.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredBiomarkers = BIOMARKERS_DB.filter(b => 
    b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Group biomarkers by category
  const biomarkersByCategory = useMemo(() => {
    const groups: Record<string, typeof BIOMARKERS_DB> = {};
    filteredBiomarkers.forEach(b => {
      if (!groups[b.category]) groups[b.category] = [];
      groups[b.category].push(b);
    });
    return groups;
  }, [filteredBiomarkers]);

  const handleUploadToCabinet = () => {
    // Generate Title intelligently
    let title = "Назначение анализов";
    if (selectedPanelObjects.length === 1 && selectedBiomarkerObjects.length === 0) {
      title = selectedPanelObjects[0].title;
    } else if (selectedPanelObjects.length > 0) {
       title = `Комплексное назначение (${selectedPanelObjects.map(p => p.title).join(", ")})`;
    } else if (selectedBiomarkerObjects.length > 0) {
       title = "Индивидуальные биомаркеры";
    }

    // Generate Items List for display
    // For panels, we might want to list the biomarkers IN the panel if it's a single panel, 
    // or just list the panel names if it's complex.
    // The screenshot shows specific biomarkers listed: "ТТГ, Т4 свободный..."
    
    let displayItems: string[] = [];
    
    if (selectedPanelObjects.length > 0) {
      // Collect biomarkers from panels for detailed list
      selectedPanelObjects.forEach(panel => {
         const panelMarkers = BIOMARKERS_DB.filter(b => panel.biomarkers.includes(b.id)).map(b => b.name);
         displayItems = [...displayItems, ...panelMarkers];
      });
    }
    
    // Add individual biomarkers
    const individualNames = selectedBiomarkerObjects.map(b => b.name);
    displayItems = [...displayItems, ...individualNames];

    // Create new analysis record
    const newAnalysis = {
      id: Date.now(),
      date: new Date().toLocaleDateString("ru-RU"),
      title: title,
      status: "pending",
      items: displayItems,
      clinicNote: note || "Сдать натощак, в первой половине дня."
    };

    // Save to localStorage to simulate backend
    const existingData = JSON.parse(localStorage.getItem('mock_patient_analyses') || '[]');
    localStorage.setItem('mock_patient_analyses', JSON.stringify([newAnalysis, ...existingData]));

    toast({
      title: "Загружено в личный кабинет",
      description: `Назначение "${title}" успешно создано для клиента.`,
    });
    
    onOpenChange(false);
    clearSelection();
  };

  const handleAction = (action: string) => {
    toast({
      title: action,
      description: `Список анализов для ${clientName} успешно обработан.`,
    });
  };

  const clearSelection = () => {
    setSelectedPanels([]);
    setSelectedBiomarkers([]);
    setNote("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col p-0 gap-0 overflow-hidden">
        <DialogHeader className="px-6 py-4 border-b shrink-0">
          <DialogTitle className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-primary" />
            Назначение анализов
          </DialogTitle>
          <DialogDescription>
            Выберите готовые панели или отдельные биомаркеры для клиента {clientName}
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 flex min-h-0">
          {/* LEFT: Selection Area */}
          <div className="flex-1 flex flex-col border-r min-w-0">
            <div className="p-4 border-b bg-muted/10">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Поиск панелей или биомаркеров..." 
                  className="pl-9" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <Tabs defaultValue="panels" className="flex-1 flex flex-col min-h-0">
              <TabsList className="w-full justify-start rounded-none border-b px-4 h-12">
                <TabsTrigger value="panels" className="data-[state=active]:bg-muted">Панели ({filteredPanels.length})</TabsTrigger>
                <TabsTrigger value="biomarkers" className="data-[state=active]:bg-muted">Биомаркеры ({filteredBiomarkers.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="panels" className="flex-1 overflow-y-auto p-4 m-0 space-y-3">
                {filteredPanels.map(panel => {
                  const isSelected = selectedPanels.includes(panel.id);
                  const biomarkersCount = panel.biomarkers.length;
                  const estimatedPrice = BIOMARKERS_DB
                    .filter(b => panel.biomarkers.includes(b.id))
                    .reduce((sum, b) => sum + b.price, 0);

                  return (
                    <div 
                      key={panel.id} 
                      className={`
                        border rounded-lg p-4 transition-all cursor-pointer hover:border-primary/50
                        ${isSelected ? 'bg-primary/5 border-primary ring-1 ring-primary/20' : 'bg-card'}
                      `}
                      onClick={() => togglePanel(panel.id)}
                    >
                      <div className="flex items-start gap-3">
                        <Checkbox checked={isSelected} onCheckedChange={() => togglePanel(panel.id)} />
                        <div className="flex-1">
                          <div className="flex justify-between">
                            <h4 className="font-semibold text-sm">{panel.title}</h4>
                            <span className="text-xs font-mono font-medium text-muted-foreground">~{estimatedPrice} ₽</span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{panel.description}</p>
                          <div className="flex gap-2 mt-2">
                            <Badge variant="secondary" className="text-[10px] h-5">{biomarkersCount} показателей</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </TabsContent>

              <TabsContent value="biomarkers" className="flex-1 overflow-y-auto p-0 m-0">
                <div className="divide-y">
                  {Object.entries(biomarkersByCategory).map(([category, items]) => (
                    <div key={category}>
                      <div className="bg-muted/30 px-4 py-2 text-xs font-bold uppercase text-muted-foreground sticky top-0 backdrop-blur-sm">
                        {category}
                      </div>
                      <div className="divide-y">
                        {items.map(biomarker => {
                           const isSelected = selectedBiomarkers.includes(biomarker.id);
                           return (
                             <div 
                               key={biomarker.id} 
                               className={`
                                 flex items-center gap-3 px-4 py-3 hover:bg-muted/50 cursor-pointer transition-colors
                                 ${isSelected ? 'bg-primary/5' : ''}
                               `}
                               onClick={() => toggleBiomarker(biomarker.id)}
                             >
                               <Checkbox checked={isSelected} onCheckedChange={() => toggleBiomarker(biomarker.id)} />
                               <div className="flex-1 min-w-0">
                                 <div className="flex justify-between items-center">
                                   <span className="text-sm font-medium truncate pr-2">{biomarker.name}</span>
                                   <span className="text-xs text-muted-foreground whitespace-nowrap">{biomarker.price} ₽</span>
                                 </div>
                                 <div className="text-[10px] text-muted-foreground flex gap-2">
                                   {biomarker.unit !== '-' && <span>{biomarker.unit}</span>}
                                 </div>
                               </div>
                             </div>
                           );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* RIGHT: Summary & Actions */}
          <div className="w-80 flex flex-col bg-muted/10 shrink-0">
            <div className="p-4 border-b bg-background flex items-center justify-between">
              <h3 className="font-semibold text-sm">Выбрано</h3>
              {totalCount > 0 && (
                <Button variant="ghost" size="sm" onClick={clearSelection} className="h-6 text-xs text-muted-foreground hover:text-destructive">
                  Очистить
                </Button>
              )}
            </div>

            <ScrollArea className="flex-1 p-4">
              {totalCount === 0 ? (
                <div className="text-center py-10 text-muted-foreground">
                  <FileText className="h-10 w-10 mx-auto mb-3 opacity-20" />
                  <p className="text-sm">Ничего не выбрано</p>
                  <p className="text-xs opacity-70 mt-1">Добавьте панели или отдельные анализы из списка слева</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {selectedPanels.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Панели</div>
                      {selectedPanelObjects.map(p => (
                        <div key={p.id} className="group flex justify-between items-start text-sm bg-background p-2 rounded border shadow-sm">
                          <span className="line-clamp-2">{p.title}</span>
                          <button onClick={() => togglePanel(p.id)} className="text-muted-foreground hover:text-destructive ml-2">
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {selectedBiomarkers.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Биомаркеры</div>
                      {selectedBiomarkerObjects.map(b => (
                        <div key={b.id} className="group flex justify-between items-start text-sm bg-background p-2 rounded border shadow-sm">
                          <span className="line-clamp-2">{b.name}</span>
                          <button onClick={() => toggleBiomarker(b.id)} className="text-muted-foreground hover:text-destructive ml-2">
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="space-y-2 pt-2">
                    <Label className="text-xs uppercase text-muted-foreground">Комментарий для клиента</Label>
                    <Textarea 
                      placeholder="Например: Сдать до 10:00 натощак" 
                      className="h-20 text-xs resize-none"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                    />
                  </div>
                </div>
              )}
            </ScrollArea>

            <div className="p-4 bg-background border-t space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-sm text-muted-foreground">Итого (примерно):</span>
                <span className="text-xl font-bold">{totalCost.toLocaleString()} ₽</span>
              </div>
              
              <div className="grid grid-cols-1 gap-2">
                <Button 
                   className="w-full" 
                   disabled={totalCount === 0} 
                   onClick={handleUploadToCabinet}
                >
                  <UploadCloud className="mr-2 h-4 w-4" />
                  Загрузить в ЛК клиента
                </Button>
                <div className="grid grid-cols-2 gap-2">
                  <Button 
                    variant="outline" 
                    disabled={totalCount === 0}
                    onClick={() => handleAction("Отправлено на печать")}
                  >
                    <Printer className="mr-2 h-4 w-4" />
                    Печать
                  </Button>
                  <Button 
                    variant="outline" 
                    disabled={totalCount === 0}
                    onClick={() => handleAction("Отправлено на почту")}
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    Email
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
