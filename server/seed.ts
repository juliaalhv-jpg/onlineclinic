import { db } from "./db";
import { users, clients, diaryEntries, protocols, appointments, labResults, lessons, notifications } from "@shared/schema";
import bcrypt from "bcryptjs";

export async function seedDatabase() {
  const existingClients = await db.select().from(clients);
  if (existingClients.length > 0) {
    console.log("Database already seeded, skipping...");
    return;
  }

  console.log("Seeding database...");

  const hashedPassword = await bcrypt.hash("password", 10);
  const hashedDemoPassword = await bcrypt.hash("demo", 10);

  await db.insert(users).values([
    {
      id: "spec-1",
      username: "specialist",
      password: hashedPassword,
      name: "Храмова-Воробьева Юлия Александровна",
      email: "yulia.hv@clinic.ru",
      role: "specialist",
      specialization: "Нутритерапевт",
    },
    {
      id: "client-user-1",
      username: "client",
      password: hashedPassword,
      name: "Алексей Иванов",
      email: "alex.ivanov@example.com",
      role: "patient",
    },
    {
      id: "demo-user-1",
      username: "demo",
      password: hashedDemoPassword,
      name: "Демо Специалист",
      email: "demo@clinic.ru",
      role: "specialist",
      specialization: "Нутритерапевт (демо)",
    },
  ]);

  await db.insert(clients).values([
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
      accessibleLessons: ["kb-1"],
      isDemo: true,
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
      avatar: "https://i.pravatar.cc/150?u=pat-2",
      accessibleLessons: [],
      isDemo: true,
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
      avatar: "https://i.pravatar.cc/150?u=pat-3",
      accessibleLessons: [],
      isDemo: true,
    },
  ]);

  await db.insert(diaryEntries).values([
    {
      id: "diary-1",
      clientId: "pat-1",
      clientName: "Алексей Иванов",
      date: "2024-02-05",
      breakfast: "Овсяная каша с ягодами, зеленый чай",
      lunch: "Куриный суп, салат из свежих овощей",
      dinner: "Запеченная рыба с брокколи",
      drinks: "Вода 1.5л, кофе без сахара",
      snacks: "Яблоко, горсть орехов",
      comments: "Чувствовала себя хорошо, энергии достаточно",
      specialistAnalysis: "Хороший баланс белков и овощей. Стоит добавить немного больше сложных углеводов в обед.",
      aiAnalysis: "Рацион сбалансирован. Примерная калорийность: 1800 ккал. Б/Ж/У: 30%/30%/40%. Достаточное количество клетчатки.",
      mealPhotos: [],
      portionWeights: [
        { mealType: "breakfast", weight: "250 г" },
        { mealType: "lunch", weight: "400 г" },
      ],
    },
    {
      id: "diary-2",
      clientId: "pat-2",
      clientName: "Мария Петрова",
      date: "2024-02-06",
      breakfast: "Тост с авокадо, кофе с молоком",
      lunch: "Паста карбонара",
      dinner: "Салат цезарь",
      drinks: "Вода 0.5л, сок",
      snacks: "Шоколадный батончик",
      comments: "Тяжесть после обеда",
      mealPhotos: [
        { mealType: "lunch", url: "https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=200&auto=format&fit=crop" },
      ],
      portionWeights: [],
    },
  ]);

  await db.insert(protocols).values([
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
        { id: "i-4", type: "lifestyle", name: "Сон", notes: "Отбой до 23:00" },
      ],
    },
  ]);

  const now = new Date();
  const today10am = new Date(now);
  today10am.setHours(10, 0, 0, 0);
  const today11am = new Date(now);
  today11am.setHours(11, 0, 0, 0);
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(14, 0, 0, 0);
  const tomorrowEnd = new Date(tomorrow);
  tomorrowEnd.setHours(15, 0, 0, 0);

  await db.insert(appointments).values([
    {
      id: "apt-1",
      clientId: "pat-1",
      title: "Повторная консультация",
      type: "followup",
      start: today10am,
      end: today11am,
      status: "confirmed",
      price: 5000,
    },
    {
      id: "apt-2",
      clientId: "pat-2",
      title: "Первичная консультация",
      type: "initial",
      start: tomorrow,
      end: tomorrowEnd,
      status: "confirmed",
      price: 7000,
    },
  ]);

  await db.insert(labResults).values([
    {
      id: "lab-1",
      clientId: "pat-1",
      date: "2024-02-01",
      name: "Общий анализ крови",
      status: "processed",
      url: "#",
    },
    {
      id: "lab-2",
      clientId: "pat-1",
      date: "2024-02-03",
      name: "Витамин D (25-OH)",
      status: "pending",
      url: "#",
    },
  ]);

  await db.insert(lessons).values([
    {
      id: "kb-1",
      title: "Урок 1. Основы сбалансированного питания",
      category: "Питание",
      videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      content: "В этом уроке мы разберем базовые принципы построения рациона...",
      files: [{ name: "Памятка по белкам.pdf", url: "#" }],
    },
    {
      id: "kb-2",
      title: "Урок 2. Гигиена сна и циркадные ритмы",
      category: "Образ жизни",
      content: "Почему важно ложиться спать сегодня, а просыпаться завтра...",
      files: [],
    },
  ]);

  await db.insert(notifications).values([
    {
      userId: "spec-1",
      type: "lab",
      title: "Новые анализы загружены",
      message: "Алексей Иванов загрузил результаты общего анализа крови. Требует проверки.",
      read: false,
      link: "/labs",
    },
    {
      userId: "spec-1",
      type: "diary",
      title: "Дневник питания заполнен",
      message: "Мария Петрова заполнила дневник питания за 3 дня подряд. Отличный прогресс!",
      read: false,
      link: "/diary",
    },
    {
      userId: "spec-1",
      type: "appointment",
      title: "Напоминание о приёме",
      message: "Консультация с Иваном Сидоровым через 1 час. Подготовьте протокол.",
      read: false,
      link: "/calendar",
    },
    {
      userId: "spec-1",
      type: "warning",
      title: "Низкая приверженность",
      message: "Клиент Петрова М.С. не заполняла дневник 7 дней. Комплаентность упала до 28%.",
      read: false,
      link: "/patients",
    },
    {
      userId: "spec-1",
      type: "protocol",
      title: "Протокол завершён",
      message: "Протокол «Базовая нутриподдержка» для Алексея Иванова успешно завершён.",
      read: true,
      link: "/protocols",
    },
  ]);

  console.log("Database seeded successfully!");
}
