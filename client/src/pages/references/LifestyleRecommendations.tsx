import { 
  ArrowLeft, 
  Search, 
  Plus, 
  Trash2, 
  Edit,
  Save,
  Moon
} from "lucide-react";
import { Link } from "wouter";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { useState } from "react";
import { MOCK_LIFESTYLE_RECOMMENDATIONS } from "@/lib/mockData";
import { Badge } from "@/components/ui/badge";

export default function LifestyleRecommendations() {
  const [items, setItems] = useState(MOCK_LIFESTYLE_RECOMMENDATIONS);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState<any>(null);

  const filteredItems = items.filter(i => 
    i.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const newItem = {
      id: currentItem ? currentItem.id : `ls-${Date.now()}`,
      title: formData.get("title") as string,
      category: formData.get("category") as string,
      description: formData.get("description") as string,
    };

    if (currentItem) {
      setItems(items.map(i => i.id === currentItem.id ? newItem : i));
    } else {
      setItems([...items, newItem]);
    }
    setIsDialogOpen(false);
    setCurrentItem(null);
  };

  const handleDelete = (id: string) => {
    setItems(items.filter(i => i.id !== id));
  };

  const openEdit = (item: any) => {
    setCurrentItem(item);
    setIsDialogOpen(true);
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/references">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Рекомендации по образу жизни</h1>
              <p className="text-sm text-muted-foreground">Справочник советов по сну, активности и стресс-менеджменту</p>
            </div>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => setCurrentItem(null)}>
                <Plus className="mr-2 h-4 w-4" />
                Добавить
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>{currentItem ? "Редактировать рекомендацию" : "Новая рекомендация"}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSave} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Название</label>
                  <Input name="title" defaultValue={currentItem?.title} required placeholder="Например: Гигиена сна" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Категория</label>
                  <Input name="category" defaultValue={currentItem?.category} required placeholder="Например: Сон, Стресс, Спорт" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Описание / Текст рекомендации</label>
                  <Textarea name="description" defaultValue={currentItem?.description} required className="min-h-[150px]" placeholder="Введите текст рекомендации..." />
                </div>
                <DialogFooter>
                  <Button type="submit">Сохранить</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex items-center gap-4 bg-white p-4 rounded-xl border shadow-sm">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              className="pl-9 bg-slate-50 border-slate-200" 
              placeholder="Поиск рекомендаций..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <Card key={item.id} className="group hover:border-primary/50 transition-all">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <Badge variant="secondary" className="mb-2">{item.category}</Badge>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => openEdit(item)}>
                      <Edit className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive" onClick={() => handleDelete(item.id)}>
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
                <CardTitle className="text-base leading-snug">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-4">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}