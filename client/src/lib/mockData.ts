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
    aiAnalysis: "Рацион сбалансирован. Примерная калорийность: 1800 ккал. Б/Ж/У: 30%/30%/40%. Достаточное количество клетчатки."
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
    createdAt: new Date("2024-02-06T14:30:00")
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
