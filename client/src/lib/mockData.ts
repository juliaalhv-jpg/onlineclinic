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

export interface Client {
  id: string;
  fullName: string;
  email: string;
  age: number;
  gender: "male" | "female";
  status: "active" | "archived" | "new";
  lastVisit: string;
  compliance: number; // 0-100
  diagnosis: string[];
  avatar?: string;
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
    age: 34,
    gender: "male",
    status: "active",
    lastVisit: "2024-02-01",
    compliance: 85,
    diagnosis: ["Инсулинорезистентность", "Дефицит Витамина D"],
    avatar: "https://i.pravatar.cc/150?u=pat-1"
  },
  {
    id: "pat-2",
    fullName: "Мария Петрова",
    email: "maria.p@example.com",
    age: 28,
    gender: "female",
    status: "new",
    lastVisit: "2024-02-05",
    compliance: 0,
    diagnosis: ["Синдром усталости"],
    avatar: "https://i.pravatar.cc/150?u=pat-2"
  },
  {
    id: "pat-3",
    fullName: "Сергей Смирнов",
    email: "s.smirnov@example.com",
    age: 45,
    gender: "male",
    status: "active",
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

// Stats
export const DASHBOARD_STATS = {
  activeClients: 24,
  newConsultations: 3,
  pendingAnalyses: 5,
  lowCompliance: 2
};
