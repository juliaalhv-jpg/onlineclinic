// Mock Biomarkers Database
export const BIOMARKERS_DB = [
  { id: 1, name: "Ферритин", category: "Обмен железа", unit: "мкг/л", price: 650 },
  { id: 2, name: "Витамин D (25-OH)", category: "Витамины", unit: "нг/мл", price: 1800 },
  { id: 3, name: "ТТГ", category: "Щитовидная железа", unit: "мЕд/л", price: 450 },
  { id: 4, name: "Т4 свободный", category: "Щитовидная железа", unit: "пмоль/л", price: 450 },
  { id: 5, name: "Т3 свободный", category: "Щитовидная железа", unit: "пмоль/л", price: 450 },
  { id: 6, name: "Гликированный гемоглобин", category: "Углеводный обмен", unit: "%", price: 600 },
  { id: 7, name: "Инсулин", category: "Углеводный обмен", unit: "мкЕд/мл", price: 550 },
  { id: 8, name: "Глюкоза", category: "Углеводный обмен", unit: "ммоль/л", price: 250 },
  { id: 9, name: "С-реактивный белок (ультрачувствительный)", category: "Воспаление", unit: "мг/л", price: 550 },
  { id: 10, name: "Гомоцистеин", category: "Сердечно-сосудистая", unit: "мкмоль/л", price: 1200 },
  { id: 11, name: "Общий белок", category: "Белковый обмен", unit: "г/л", price: 280 },
  { id: 12, name: "АЛТ", category: "Печень", unit: "Ед/л", price: 280 },
  { id: 13, name: "АСТ", category: "Печень", unit: "Ед/л", price: 280 },
  { id: 14, name: "Билирубин общий", category: "Печень", unit: "мкмоль/л", price: 280 },
  { id: 15, name: "Витамин B12", category: "Витамины", unit: "пг/мл", price: 850 },
];

export const ANALYSIS_TEMPLATES = [
  { 
    id: "panel-menopause", 
    title: "Для менопаузы", 
    description: "Базовый чекап для женщин в период менопаузального перехода", 
    biomarkers: [1, 2, 3, 4, 6, 8, 11] // IDs from BIOMARKERS_DB
  },
  { 
    id: "panel-pregnancy", 
    title: "Подготовка к беременности", 
    description: "Расширенная панель для планирования беременности", 
    biomarkers: [1, 2, 3, 4, 6, 7, 10, 11, 15] 
  },
  { 
    id: "panel-men", 
    title: "Для мужчин", 
    description: "Ежегодный чекап мужского здоровья", 
    biomarkers: [3, 6, 8, 12, 13, 14] 
  },
  { 
    id: "panel-women", 
    title: "Для женщин", 
    description: "Базовая оценка женского здоровья", 
    biomarkers: [1, 2, 3, 4, 6, 8, 11] 
  },
  { 
    id: "panel-children", 
    title: "Для детей", 
    description: "Скрининг здоровья ребенка", 
    biomarkers: [2, 3, 8, 11] 
  },
  { 
    id: "panel-elderly", 
    title: "Для пожилых", 
    description: "Геронтологический профиль", 
    biomarkers: [1, 2, 6, 8, 9, 10, 11, 12, 13] 
  },
];