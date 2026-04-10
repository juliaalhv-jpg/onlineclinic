import { 
  Database, 
  Pill, 
  Activity, 
  FileText, 
  FlaskConical, 
  ClipboardCheck, 
  HelpCircle,
  ChevronRight,
  Moon,
  ShoppingBag
} from "lucide-react";
import { Link } from "wouter";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const REFERENCE_TYPES = [
  { 
    title: "Образ жизни", 
    desc: "Рекомендации по сну, стрессу и активности", 
    icon: Moon, 
    href: "/references/lifestyle",
    color: "text-pink-600",
    bg: "bg-pink-50"
  },
  { 
    title: "БАД (Нутрицевтики)", 
    desc: "База препаратов, дозировок и брендов", 
    icon: Pill, 
    href: "/references/supplements",
    color: "text-emerald-600",
    bg: "bg-emerald-50"
  },
  { 
    title: "Биомаркеры", 
    desc: "Справочник лабораторных показателей", 
    icon: Activity, 
    href: "/references/biomarkers",
    color: "text-blue-600",
    bg: "bg-blue-50"
  },
  { 
    title: "Клинические тесты", 
    desc: "Опросники и функциональные пробы", 
    icon: FlaskConical, 
    href: "/references/tests",
    color: "text-purple-600",
    bg: "bg-purple-50"
  },
  { 
    title: "Панели анализов", 
    desc: "Готовые наборы лабораторных исследований", 
    icon: FileText, 
    href: "/references/lab-panels",
    color: "text-orange-600",
    bg: "bg-orange-50"
  },
  { 
    title: "Клинические состояния", 
    desc: "Справочник диагнозов и синдромов", 
    icon: Database, 
    href: "/references/conditions",
    color: "text-red-600",
    bg: "bg-red-50"
  },
  { 
    title: "Шаблоны протоколов", 
    desc: "Заготовки схем лечения", 
    icon: ClipboardCheck, 
    href: "/references/protocol-templates",
    color: "text-cyan-600",
    bg: "bg-cyan-50"
  },
  { 
    title: "Шаблоны анкет", 
    desc: "Конструктор опросников для пациентов", 
    icon: HelpCircle, 
    href: "/references/form-templates",
    color: "text-indigo-600",
    bg: "bg-indigo-50"
  },
  { 
    title: "Рационы питания", 
    desc: "База диетических протоколов и паттернов", 
    icon: Pill, 
    href: "/references/diets",
    color: "text-green-600",
    bg: "bg-green-50"
  },
  { 
    title: "Справочник услуг", 
    desc: "Карточки услуг и программ с содержанием и стоимостью", 
    icon: ShoppingBag, 
    href: "/references/services",
    color: "text-violet-600",
    bg: "bg-violet-50"
  },
];

export default function ReferencesGrid() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Справочники</h1>
          <p className="text-muted-foreground mt-1">Централизованное управление медицинскими данными и шаблонами.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {REFERENCE_TYPES.map((ref) => (
            <Link key={ref.href} href={ref.href}>
              <Card className="hover:shadow-md transition-all cursor-pointer group border-transparent hover:border-primary/20">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 ${ref.bg} ${ref.color}`}>
                    <ref.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                       <h3 className="font-bold text-lg">{ref.title}</h3>
                       <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{ref.desc}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
