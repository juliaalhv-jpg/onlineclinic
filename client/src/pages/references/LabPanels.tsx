import { MainLayout } from "@/components/layout/MainLayout";
import { 
  FileText, 
  ArrowRight,
  User,
  Baby,
  Activity,
  Heart
} from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ANALYSIS_TEMPLATES } from "@/lib/mockBiomarkers";
import { useLocation } from "wouter";

export default function LabPanels() {
  const [_, setLocation] = useLocation();

  const getIconForPanel = (id: string) => {
    if (id.includes('menopause')) return <Activity className="h-6 w-6 text-pink-500" />;
    if (id.includes('pregnancy')) return <Baby className="h-6 w-6 text-purple-500" />;
    if (id.includes('men')) return <User className="h-6 w-6 text-blue-500" />;
    if (id.includes('women')) return <User className="h-6 w-6 text-rose-500" />;
    if (id.includes('children')) return <Baby className="h-6 w-6 text-emerald-500" />;
    if (id.includes('elderly')) return <Heart className="h-6 w-6 text-amber-500" />;
    return <FileText className="h-6 w-6 text-slate-500" />;
  };

  return (
    <MainLayout>
       <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Панели анализов</h1>
          <p className="text-slate-500 mt-1">Готовые наборы лабораторных исследований по состояниям</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
           {ANALYSIS_TEMPLATES.map((panel) => (
             <Card key={panel.id} className="flex flex-col hover:shadow-md transition-shadow cursor-pointer border-slate-200">
               <CardHeader>
                 <div className="flex items-start justify-between">
                   <div className="p-2 bg-slate-50 rounded-lg border">
                     {getIconForPanel(panel.id)}
                   </div>
                   <Badge variant="secondary">{panel.biomarkers.length} пок.</Badge>
                 </div>
                 <CardTitle className="mt-4">{panel.title}</CardTitle>
                 <CardDescription className="line-clamp-2">{panel.description}</CardDescription>
               </CardHeader>
               <CardFooter className="mt-auto pt-0">
                  <Button 
                    className="w-full bg-[#0E8C8C]/10 text-[#0E8C8C] hover:bg-[#0E8C8C]/20 border-0 shadow-none"
                    onClick={() => setLocation(`/references/biomarkers?template=${panel.id}`)}
                  >
                    Открыть в конструкторе <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
               </CardFooter>
             </Card>
           ))}
        </div>
       </div>
    </MainLayout>
  );
}
