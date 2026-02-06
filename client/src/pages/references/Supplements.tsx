import { useState } from "react";
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Upload, 
  MoreVertical,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const SUPPLEMENTS_DB = [
  { id: 1, name: "Magnesium Glycinate", active: "Magnesium", brand: "Pure Encapsulations", form: "Capsules", status: "Active", updated: "2024-02-01" },
  { id: 2, name: "Vitamin D3 + K2", active: "D3, K2", brand: "Thorne", form: "Liquid", status: "Active", updated: "2024-01-28" },
  { id: 3, name: "Berberine 500mg", active: "Berberine HCL", brand: "Life Extension", form: "Capsules", status: "Active", updated: "2024-02-05" },
  { id: 4, name: "Omega-3 Platinum", active: "EPA/DHA", brand: "Nordic Naturals", form: "Softgels", status: "Draft", updated: "2024-02-03" },
  { id: 5, name: "Zinc Picolinate", active: "Zinc", brand: "Now Foods", form: "Tablets", status: "Active", updated: "2024-01-15" },
];

export default function ReferenceSupplements() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");

  const handleAction = (action: string) => {
    toast({
      title: action,
      description: "Функция выполняется (симуляция).",
    });
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">БАД (Нутрицевтики)</h1>
            <p className="text-muted-foreground">Единый справочник препаратов и добавок клиники</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => handleAction("Импорт из Excel")}>
              <Upload className="mr-2 h-4 w-4" /> Импорт
            </Button>
            <Button variant="outline" onClick={() => handleAction("Экспорт в Excel")}>
              <Download className="mr-2 h-4 w-4" /> Экспорт
            </Button>
            <Button onClick={() => handleAction("Добавить БАД")}>
              <Plus className="mr-2 h-4 w-4" /> Добавить
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader className="border-b bg-muted/5">
            <div className="flex flex-col md:flex-row gap-4 justify-between">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Поиск по названию, бренду, веществу..." 
                  className="pl-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" /> Фильтры
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[300px]">Название</TableHead>
                  <TableHead>Бренд</TableHead>
                  <TableHead>Вещество</TableHead>
                  <TableHead>Форма</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead>Обновлено</TableHead>
                  <TableHead className="text-right"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {SUPPLEMENTS_DB.map((item) => (
                  <TableRow key={item.id} className="hover:bg-muted/30 cursor-pointer">
                    <TableCell className="font-semibold text-primary">{item.name}</TableCell>
                    <TableCell>{item.brand}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{item.active}</TableCell>
                    <TableCell>{item.form}</TableCell>
                    <TableCell>
                      <Badge variant={item.status === 'Active' ? 'secondary' : 'outline'}>
                        {item.status === 'Active' ? 'Активен' : 'Черновик'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-xs">{item.updated}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
          <div className="p-4 border-t bg-muted/5 flex items-center justify-between">
             <p className="text-xs text-muted-foreground">Показано 1-5 из 500 записей</p>
             <div className="flex gap-1">
                <Button variant="outline" size="icon" className="h-8 w-8"><ChevronLeft className="h-4 w-4" /></Button>
                <Button variant="outline" size="icon" className="h-8 w-8 bg-primary text-primary-foreground">1</Button>
                <Button variant="outline" size="icon" className="h-8 w-8">2</Button>
                <Button variant="outline" size="icon" className="h-8 w-8"><ChevronRight className="h-4 w-4" /></Button>
             </div>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
