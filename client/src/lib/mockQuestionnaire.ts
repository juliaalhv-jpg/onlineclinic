
export interface Question {
  id: string;
  text: string;
  type: "text" | "radio" | "checkbox" | "date" | "number";
  options?: string[];
  section: string;
}

export interface QuestionnaireSection {
  id: string;
  title: string;
  questions: Question[];
}

export const QUESTIONNAIRE_STRUCTURE: QuestionnaireSection[] = [
  {
    id: "personal",
    title: "Персональные данные",
    questions: [
      { id: "profession", text: "Профессия", type: "text", section: "personal" },
      { id: "night_shifts", text: "Работаете в ночные смены?", type: "radio", options: ["Да", "Нет"], section: "personal" },
      { id: "dob", text: "Дата рождения", type: "date", section: "personal" },
      { id: "contact_doctor", text: "Могу ли я контактировать с Вашим врачом в случае необходимости?", type: "radio", options: ["Да", "Нет"], section: "personal" }
    ]
  },
  {
    id: "complaints",
    title: "Жалобы и симптомы",
    questions: [
      { id: "main_complaint", text: "Основная жалоба", type: "text", section: "complaints" },
      { id: "symptoms_list", text: "Отметьте симптомы", type: "checkbox", options: ["Головная боль", "Усталость", "Бессонница", "Проблемы с ЖКТ", "Аллергия", "Лишний вес"], section: "complaints" }
    ]
  },
  {
    id: "lifestyle",
    title: "Образ жизни",
    questions: [
      { id: "sleep_time", text: "Во сколько ложитесь спать?", type: "text", section: "lifestyle" },
      { id: "wake_time", text: "Во сколько встаете?", type: "text", section: "lifestyle" },
      { id: "sport", text: "Занимаетесь ли спортом?", type: "radio", options: ["Да", "Нет"], section: "lifestyle" }
    ]
  },
  {
    id: "nutrition",
    title: "Питание",
    questions: [
      { id: "meals_count", text: "Сколько раз в день вы едите?", type: "number", section: "nutrition" },
      { id: "water", text: "Сколько стаканов воды пьете в день?", type: "number", section: "nutrition" }
    ]
  }
];

export const FUNCTIONAL_MATRIX_SECTIONS = [
  { id: "antecedents", title: "Предшественники (Antecedents)", description: "Генетика, семейная история, прошлые события" },
  { id: "triggers", title: "Триггеры (Triggers)", description: "События, запускающие симптомы (инфекции, травмы, токсины)" },
  { id: "mediators", title: "Медиаторы (Mediators)", description: "Факторы, поддерживающие болезнь" },
  { id: "systems_stress", title: "Системы под стрессом", description: "Иммунная, гормональная, детокс и др." },
  { id: "goals", title: "Терапевтические цели", description: "Стратегия восстановления" }
];
