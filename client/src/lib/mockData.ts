// Mock data for the Online CLINIC prototype

export type UserRole = "specialist" | "patient" | "admin" | "assistant";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  specialization?: string; // For specialists
}

export interface KnowledgeBaseLesson {
  id: string;
  title: string;
  videoUrl?: string;
  audioUrl?: string;
  files?: { name: string; url: string }[];
  content: string; // HTML/Markdown description
  category: string;
}

export const MOCK_LESSONS: KnowledgeBaseLesson[] = [
  {
    id: "kb-1",
    title: "Урок 1. Основы сбалансированного питания",
    category: "Питание",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", // Placeholder
    content: "В этом уроке мы разберем базовые принципы построения рациона...",
    files: [
      { name: "Памятка по белкам.pdf", url: "#" }
    ]
  },
  {
    id: "kb-2",
    title: "Урок 2. Гигиена сна и циркадные ритмы",
    category: "Образ жизни",
    content: "Почему важно ложиться спать сегодня, а просыпаться завтра...",
  }
];

export interface Client {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  age: number;
  gender: "male" | "female";
  status: "new" | "questionnaire" | "active" | "archived"; 
  crmStage?: "new_lead" | "questionnaire_in_progress" | "active_client";
  lastVisit: string;
  compliance: number; // 0-100
  diagnosis: string[];
  avatar?: string;
  accessibleLessons?: string[]; // IDs of lessons accessible to this client
}

export interface Protocol {
  id: string;
  clientId: string;
  title: string;
  status: "draft" | "active" | "archived";
  createdAt: string;
  updatedAt: string;
  items: ProtocolItem[];
}

export interface ProtocolItem {
  id: string;
  type: "supplement" | "lifestyle" | "diet" | "test";
  name: string;
  dosage?: string;
  frequency?: string;
  duration?: string;
  notes?: string;
}

export interface LabResult {
  id: string;
  clientId: string;
  date: string;
  name: string; // e.g., "General Blood Test"
  status: "processed" | "pending";
  url: string; // link to PDF
}

export type AppointmentType = "initial" | "consultation" | "followup";

export interface Appointment {
  id: string;
  clientId: string;
  title: string;
  type: AppointmentType;
  start: Date;
  end: Date;
  status: "confirmed" | "pending" | "cancelled";
  notes?: string;
  price?: number;
}

export interface DiaryEntry {
  id: string;
  clientId: string;
  clientName: string;
  date: string;
  breakfast: string;
  lunch: string;
  dinner: string;
  drinks: string;
  snacks: string;
  comments: string;
  createdAt: Date;
  specialistAnalysis?: string;
  aiAnalysis?: string;
  // New fields
  mealPhotos?: { mealType: string, url: string }[];
  portionWeights?: { mealType: string, weight: string }[];
}

export const MOCK_DIARY_ENTRIES: DiaryEntry[] = [
  {
    id: "1",
    clientId: "pat-1",
    clientName: "Алексей Иванов",
    date: "2024-02-05",
    breakfast: "Овсяная каша с ягодами, зеленый чай",
    lunch: "Куриный суп, салат из свежих овощей",
    dinner: "Запеченная рыба с брокколи",
    drinks: "Вода 1.5л, кофе без сахара",
    snacks: "Яблоко, горсть орехов",
    comments: "Чувствовала себя хорошо, энергии достаточно",
    createdAt: new Date("2024-02-05T10:00:00"),
    specialistAnalysis: "Хороший баланс белков и овощей. Стоит добавить немного больше сложных углеводов в обед.",
    aiAnalysis: "Рацион сбалансирован. Примерная калорийность: 1800 ккал. Б/Ж/У: 30%/30%/40%. Достаточное количество клетчатки.",
    mealPhotos: [],
    portionWeights: [
      { mealType: 'breakfast', weight: '250 г' },
      { mealType: 'lunch', weight: '400 г' }
    ]
  },
  {
    id: "2",
    clientId: "pat-2",
    clientName: "Мария Петрова",
    date: "2024-02-06",
    breakfast: "Тост с авокадо, кофе с молоком",
    lunch: "Паста карбонара",
    dinner: "Салат цезарь",
    drinks: "Вода 0.5л, сок",
    snacks: "Шоколадный батончик",
    comments: "Тяжесть после обеда",
    createdAt: new Date("2024-02-06T14:30:00"),
    mealPhotos: [
        { mealType: 'lunch', url: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=200&auto=format&fit=crop' }
    ],
    portionWeights: []
  }
];

// Current Logged In User (Mock)
export const CURRENT_SPECIALIST: User = {
  id: "spec-1",
  name: "Храмова-Воробьева Юлия Александровна",
  email: "yulia.hv@clinic.ru",
  role: "specialist",
  specialization: "Нутритерапевт",
  avatar: "https://replit.com/shared/specialist_avatar.png" // Placeholder or specific image
};

// Mock Clients
export const MOCK_CLIENTS: Client[] = [
  {
    id: "pat-1",
    fullName: "Алексей Иванов",
    email: "alex.ivanov@example.com",
    phone: "+7 999 123 45 67",
    age: 34,
    gender: "male",
    status: "active",
    crmStage: "active_client",
    lastVisit: "2024-02-01",
    compliance: 85,
    diagnosis: ["Инсулинорезистентность", "Дефицит Витамина D"],
    avatar: "https://i.pravatar.cc/150?u=pat-1",
    accessibleLessons: ["kb-1"]
  },
  {
    id: "pat-2",
    fullName: "Мария Петрова",
    email: "maria.p@example.com",
    phone: "+7 999 234 56 78",
    age: 28,
    gender: "female",
    status: "new",
    crmStage: "new_lead",
    lastVisit: "2024-02-05",
    compliance: 0,
    diagnosis: ["Синдром усталости"],
    avatar: "https://i.pravatar.cc/150?u=pat-2"
  },
  {
    id: "pat-3",
    fullName: "Сергей Смирнов",
    email: "s.smirnov@example.com",
    phone: "+7 999 345 67 89",
    age: 45,
    gender: "male",
    status: "active",
    crmStage: "questionnaire_in_progress",
    lastVisit: "2024-01-20",
    compliance: 42,
    diagnosis: ["Гипертония", "Стресс"],
    avatar: "https://i.pravatar.cc/150?u=pat-3"
  }
];

// Mock Protocols
export const MOCK_PROTOCOLS: Protocol[] = [
  {
    id: "prot-1",
    clientId: "pat-1",
    title: "Базовый протокол коррекции ИР",
    status: "active",
    createdAt: "2024-02-01",
    updatedAt: "2024-02-01",
    items: [
      { id: "i-1", type: "supplement", name: "Берберин", dosage: "500 мг", frequency: "2 раза в день", duration: "2 месяца" },
      { id: "i-2", type: "supplement", name: "Витамин D3 + K2", dosage: "5000 МЕ", frequency: "Утром", duration: "3 месяца" },
      { id: "i-3", type: "diet", name: "LCHF", notes: "Исключить сахар, мучное, сладкие фрукты" },
      { id: "i-4", type: "lifestyle", name: "Сон", notes: "Отбой до 23:00" }
    ]
  }
];

// Mock Appointments
export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: "apt-1",
    clientId: "pat-1",
    title: "Повторная консультация",
    type: "followup",
    start: new Date(new Date().setHours(10, 0, 0, 0)), // Today 10:00
    end: new Date(new Date().setHours(11, 0, 0, 0)),
    status: "confirmed",
    price: 5000
  },
  {
    id: "apt-2",
    clientId: "pat-2",
    title: "Первичная консультация",
    type: "initial",
    start: new Date(new Date().setDate(new Date().getDate() + 1)), // Tomorrow
    end: new Date(new Date().setDate(new Date().getDate() + 1)), 
    status: "confirmed",
    price: 7000
  }
];

// Stats
export const DASHBOARD_STATS = {
  activeClients: 24,
  newConsultations: 3,
  pendingAnalyses: 5,
  lowCompliance: 2
};

export const LIBRARY_ITEMS = [
  { id: 'l1', type: 'supplement', name: 'Vitamin D3', category: 'Витамины', defaultDosage: '2000 ME' },
  { id: 'l2', type: 'supplement', name: 'Omega-3', category: 'Жирные кислоты', defaultDosage: '1000 мг' },
  { id: 'l3', type: 'supplement', name: 'Magnesium Glycinate', category: 'Минералы', defaultDosage: '400 мг' },
  { id: 'l4', type: 'supplement', name: 'Zinc Picolinate', category: 'Минералы', defaultDosage: '25 мг' },
  { id: 'l5', type: 'diet', name: 'Безглютеновая диета', category: 'Диета' },
  { id: 'l6', type: 'diet', name: 'LCHF', category: 'Диета' },
  { id: 'l7', type: 'lifestyle', name: 'Сон 8 часов', category: 'Режим' },
  { id: 'l8', type: 'lifestyle', name: 'Утренняя зарядка', category: 'Активность' },
];

export const MOCK_LIFESTYLE_RECOMMENDATIONS = [
  { id: 'ls1', title: 'Гигиена сна', category: 'Сон', description: 'Отход ко сну до 23:00, исключить гаджеты за час до сна.' },
  { id: 'ls2', title: 'Водный режим', category: 'Питание', description: '30 мл воды на 1 кг веса в течение дня.' },
  { id: 'ls3', title: 'Контрастный душ', category: 'Общее', description: 'Утром, заканчивать холодной водой.' },
  { id: 'ls4', title: 'Медитация', category: 'Стресс-менеджмент', description: '10 минут утром или перед сном.' },
];

export const DIET_PROTOCOLS = [
  { 
    id: "dp-1", 
    category: "Базовые «здоровые» паттерны",
    items: [
      { 
        id: "1", 
        name: "Средиземноморский рацион", 
        description: "Овощи, рыба, оливковое масло, бобовые, цельные продукты",
        indications: "Сердечно-сосудистые заболевания, профилактика диабета, общее долголетие.",
        allowedProducts: "Овощи, фрукты, орехи, семена, бобовые, картофель, цельные зерна, хлеб, травы, специи, рыба, морепродукты и оливковое масло первого отжима.",
        excludedProducts: "Сладкие напитки, добавленный сахар, переработанное мясо, рафинированные зерна, рафинированные масла.",
        menu7Days: "Понедельник: Греческий йогурт с ягодами; Салат с тунцом; Запеченная рыба с овощами...",
        recipes: "Салат Греческий: огурцы, помидоры, фета, оливки, масло..."
      },
      { id: "2", name: "DASH", description: "Антигипертензивный; акцент на калий/магний/клетчатку, низко соли" },
      { id: "3", name: "MIND", description: "Нейропротективный гибрид Mediterranean + DASH" },
      { id: "4", name: "Скандинавский (Nordic)", description: "Рыба, цельные злаки, ягоды, рапсовое масло" },
      { id: "5", name: "Whole-food / Clean eating", description: "Не «диета», а стиль: минимум ультрапереработки" },
      { id: "6", name: "Anti-inflammatory pattern", description: "Анти-воспалительный рацион: омега-3, овощи, специи, минимум сахара/трансжиров" }
    ]
  },
  {
    id: "dp-2",
    category: "Контроль веса и метаболизма",
    items: [
      { id: "7", name: "Калорийно-дефицитный рацион (CICO)", description: "Любая структура, ключ — дефицит" },
      { id: "8", name: "Низкоуглеводный (Low-carb)", description: "Обычно 50–130 г углеводов/сут" },
      { id: "9", name: "Очень низкоуглеводный / кетогенный (Keto/VLCKD)", description: "Минимум углеводов, кетоз" },
      { id: "10", name: "Low-fat", description: "Низкожировой; иногда при билиарных/панкреатических задачах" },
      { id: "11", name: "Высокобелковый (High-protein)", description: "Для снижения веса/сатиетности/сохранения мышц" },
      { id: "12", name: "Низкий гликемический индекс/нагрузка (Low-GI/GL)", description: "Контроль скачков сахара" },
      { id: "13", name: "Паттерн при жировой болезни печени", description: "Близок к Mediterranean + ограничение фруктозы/алкоголя/ультрапереработки" },
      { id: "14", name: "Инсулино-сберегающий режим", description: "Меньше перекусов, аккуратно с частотой еды" }
    ]
  },
  {
    id: "dp-3",
    category: "Временные режимы питания",
    items: [
      { id: "15", name: "Time-Restricted Eating (TRE)", description: "Окно питания 8–12 часов" },
      { id: "16", name: "Интервальное голодание (IF)", description: "16/8, 14/10, 5:2, alternate-day" },
      { id: "17", name: "Раннее ограничение окна (eTRE)", description: "Основные калории раньше, меньше вечером" },
      { id: "18", name: "Циклическое углеводное питание", description: "Чаще спорт/композиция тела" }
    ]
  },
  {
    id: "dp-4",
    category: "ЖКТ: функциональные и лечебные протоколы",
    items: [
      { id: "19", name: "Low FODMAP", description: "СРК/вздутие; этапы: исключение → реинтродукция → персонализация" },
      { id: "20", name: "SIBO-ориентированные схемы", description: "Low fermentation, bi-phasic и др." },
      { id: "21", name: "GAPS", description: "Кишечный синдром, спорная база" },
      { id: "22", name: "Specific Carbohydrate Diet (SCD)", description: "IBD/диспепсия" },
      { id: "23", name: "Элиминационные диеты", description: "Исключение триггеров на 2–6 недель → возврат" },
      { id: "24", name: "Безглютеновая диета", description: "При целиакии или по показаниям" },
      { id: "25", name: "Безлактозная диета", description: "При лактазной недостаточности" },
      { id: "26", name: "Диета при ГЭРБ/рефлюксе", description: "Исключение: кофе, жирное, мята, шоколад, поздние приемы" },
      { id: "27", name: "Диета при гастрите/язве", description: "Щадящая, мягкая текстура" },
      { id: "28", name: "Диета при панкреатите", description: "Щадяще, контролируемый жир" },
      { id: "29", name: "Диета при билиарных нарушениях", description: "Low-fat + распределение жира" },
      { id: "30", name: "Диета при дивертикулезе", description: "Клетчатка в ремиссии, щадяще при обострении" }
    ]
  },
  {
    id: "dp-5",
    category: "Аллергии и иммунные протоколы",
    items: [
      { id: "31", name: "Элиминация по IgE-аллергии", description: "Строго по диагнозу" },
      { id: "32", name: "“Big-8” elimination", description: "Исключение топ-8 аллергенов" },
      { id: "33", name: "AIP (Autoimmune Protocol)", description: "Палео-элиминация, затем реинтродукция" },
      { id: "34", name: "Low-histamine diet", description: "При гистамин-непереносимости" },
      { id: "35", name: "Low-salicylate / low-oxalate", description: "По показаниям" }
    ]
  },
  {
    id: "dp-6",
    category: "Сердечно-сосудистые",
    items: [
      { id: "36", name: "Portfolio diet", description: "Для снижения LDL" },
      { id: "37", name: "Therapeutic Lifestyle Changes (TLC)", description: "Классическая липидная схема" },
      { id: "38", name: "Средиземноморская / DASH", description: "Кардио-база" }
    ]
  },
  {
    id: "dp-7",
    category: "Почки, печень, подагра",
    items: [
      { id: "39", name: "Renal diet (ХБП)", description: "Контроль белка/фосфора/калия" },
      { id: "40", name: "Низкопуриновая", description: "Подагра" },
      { id: "41", name: "Оксалат-ограниченная", description: "При камнях" },
      { id: "42", name: "Низконатриевая", description: "Отеки, АД" },
      { id: "43", name: "Безалкогольный режим", description: "Печень, подагра" }
    ]
  },
  {
    id: "dp-8",
    category: "Женское здоровье",
    items: [
      { id: "44", name: "Паттерн при СПКЯ/ИР", description: "Low-GI + белок/клетчатка" },
      { id: "45", name: "Паттерн при эндометриозе", description: "Анти-воспалительный" },
      { id: "46", name: "Паттерн при ПМС/перименопаузе", description: "Стабильный сахар, омега-3" }
    ]
  },
  {
    id: "dp-9",
    category: "Спорт и композиция тела",
    items: [
      { id: "47", name: "Flexible dieting / IIFYM", description: "Учет макро/микро, гибкость" },
      { id: "48", name: "Рекомпозиция", description: "Умеренный дефицит + высокий белок" },
      { id: "49", name: "Периодизация питания", description: "Под тренировочный цикл" },
      { id: "50", name: "Рационы выносливости", description: "Углеводная загрузка" },
      { id: "51", name: "Cut/Bulk", description: "Сушка / набор" }
    ]
  },
  {
    id: "dp-10",
    category: "Этические и религиозные",
    items: [
      { id: "52", name: "Вегетарианство", description: "Лакто-ово, лакто, ово" },
      { id: "53", name: "Веганство", description: "Исключение всех ПЖП" },
      { id: "54", name: "Пескетарианство", description: "Рыба разрешена" },
      { id: "55", name: "Халяль/кошер", description: "Религиозные ограничения" }
    ]
  },
  {
    id: "dp-11",
    category: "Популярные направления",
    items: [
      { id: "56", name: "Paleo", description: "Палеолитическая диета" },
      { id: "57", name: "Carnivore", description: "Исключительно животная пища" },
      { id: "58", name: "Raw food", description: "Сыроедение" },
      { id: "59", name: "Keto variations", description: "Clean vs Dirty keto" },
      { id: "60", name: "Detox", description: "Соковые и детокс программы" }
    ]
  }
];

export const SUPPLEMENTS_DB = [
  { id: 1, name: "Magnesium Glycinate", active: "Magnesium", brand: "Pure Encapsulations", form: "Capsules", status: "Active", updated: "2024-02-01", dosage: "120 mg", ingredients: [{name: "Magnesium (as magnesium glycinate)", amount: "120 mg"}] },
  { id: 2, name: "Vitamin D3 + K2", active: "D3, K2", brand: "Thorne", form: "Liquid", status: "Active", updated: "2024-01-28", dosage: "1000 IU / 200 mcg", ingredients: [{name: "Vitamin D3", amount: "1000 IU"}, {name: "Vitamin K2 (MK-4)", amount: "200 mcg"}] },
  { id: 3, name: "Berberine 500mg", active: "Berberine HCL", brand: "Life Extension", form: "Capsules", status: "Active", updated: "2024-02-05", dosage: "500 mg", ingredients: [{name: "Berberine HCl", amount: "500 mg"}] },
  { id: 4, name: "Omega-3 Platinum", active: "EPA/DHA", brand: "Nordic Naturals", form: "Softgels", status: "Draft", updated: "2024-02-03", dosage: "1100 mg Omega-3", ingredients: [{name: "EPA", amount: "745 mg"}, {name: "DHA", amount: "500 mg"}] },
  { id: 5, name: "Zinc Picolinate", active: "Zinc", brand: "Now Foods", form: "Tablets", status: "Active", updated: "2024-01-15", dosage: "50 mg", ingredients: [{name: "Zinc (as Zinc Picolinate)", amount: "50 mg"}] },
];
