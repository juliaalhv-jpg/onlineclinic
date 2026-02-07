// Mock Biomarkers Database based on provided list
export const BIOMARKERS_DB = [
  // Inflammation & Proteins
  { id: 1, name: "С-реактивный белок (ультрачувствительный)", category: "Воспаление", unit: "мг/л", price: 550 },
  { id: 2, name: "Гомоцистеин", category: "Сердечно-сосудистая", unit: "мкмоль/л", price: 1200 },
  { id: 3, name: "Общий белок", category: "Белковый обмен", unit: "г/л", price: 280 },
  { id: 4, name: "Альбумин", category: "Белковый обмен", unit: "г/л", price: 300 },
  
  // Hematology
  { id: 5, name: "Общий анализ крови (ОАК) с лейкоцитарной формулой", category: "Гематология", unit: "-", price: 600 },
  { id: 63, name: "Ретикулоциты", category: "Гематология", unit: "%", price: 350 },
  { id: 21, name: "Коагулограмма", category: "Гематология", unit: "-", price: 1100 },
  
  // Lipids
  { id: 6, name: "Холестерин общий", category: "Липидный профиль", unit: "ммоль/л", price: 270 },
  { id: 7, name: "ЛПНП (Липопротеины низкой плотности)", category: "Липидный профиль", unit: "ммоль/л", price: 300 },
  { id: 8, name: "ЛПВП (Липопротеины высокой плотности)", category: "Липидный профиль", unit: "ммоль/л", price: 300 },
  { id: 9, name: "Коэффициент атерогенности", category: "Липидный профиль", unit: "-", price: 0 },
  { id: 10, name: "Триглицериды", category: "Липидный профиль", unit: "ммоль/л", price: 270 },
  { id: 46, name: "Аполипопротеин А1", category: "Липидный профиль", unit: "г/л", price: 600 },
  { id: 47, name: "Аполипопротеин В", category: "Липидный профиль", unit: "г/л", price: 600 },
  { id: 48, name: "NT-proBNP", category: "Сердечно-сосудистая", unit: "пг/мл", price: 2500 },

  // Iron & Anemia
  { id: 11, name: "Ферритин", category: "Обмен железа", unit: "мкг/л", price: 650 },
  { id: 53, name: "Железо (Fe)", category: "Обмен железа", unit: "мкмоль/л", price: 280 },
  { id: 64, name: "Трансферрин", category: "Обмен железа", unit: "г/л", price: 600 },
  { id: 65, name: "ЛЖСС", category: "Обмен железа", unit: "мкмоль/л", price: 350 },
  
  // Metabolic
  { id: 12, name: "Мочевая кислота", category: "Обмен веществ", unit: "мкмоль/л", price: 280 },
  { id: 13, name: "Инсулин", category: "Углеводный обмен", unit: "мкЕд/мл", price: 550 },
  { id: 14, name: "Глюкоза", category: "Углеводный обмен", unit: "ммоль/л", price: 250 },
  { id: 15, name: "Гликированный гемоглобин", category: "Углеводный обмен", unit: "%", price: 600 },
  { id: 73, name: "Глюкоза (моча)", category: "Углеводный обмен", unit: "ммоль/л", price: 200 },
  
  // Kidney
  { id: 16, name: "Креатинин", category: "Почки", unit: "мкмоль/л", price: 280 },
  { id: 17, name: "Мочевина", category: "Почки", unit: "ммоль/л", price: 280 },
  { id: 59, name: "Общий анализ мочи (ОАМ)", category: "Почки", unit: "-", price: 350 },
  { id: 74, name: "Кетоны (в моче)", category: "Почки", unit: "-", price: 200 },
  { id: 62, name: "Альбумин/креатининовое соотношение (ACR)", category: "Почки", unit: "-", price: 800 },

  // Liver
  { id: 18, name: "АЛТ", category: "Печень", unit: "Ед/л", price: 280 },
  { id: 19, name: "АСТ", category: "Печень", unit: "Ед/л", price: 280 },
  { id: 42, name: "Щелочная фосфатаза", category: "Печень", unit: "Ед/л", price: 280 },
  { id: 43, name: "ГГТП", category: "Печень", unit: "Ед/л", price: 280 },
  { id: 44, name: "Билирубин прямой", category: "Печень", unit: "мкмоль/л", price: 280 },
  { id: 45, name: "Билирубин общий", category: "Печень", unit: "мкмоль/л", price: 280 },
  { id: 57, name: "Альфа-Амилаза", category: "Поджелудочная", unit: "Ед/л", price: 350 },
  { id: 58, name: "ЛДГ (Лактатдегидрогеназа)", category: "Печень/Мышцы", unit: "Ед/л", price: 280 },
  { id: 22, name: "Копрограмма", category: "ЖКТ", unit: "-", price: 600 },

  // Vitamins
  { id: 20, name: "Витамин D (25-OH)", category: "Витамины", unit: "нг/мл", price: 1800 },
  { id: 55, name: "Витамин B12", category: "Витамины", unit: "пг/мл", price: 850 },
  { id: 56, name: "Фолиевая кислота", category: "Витамины", unit: "нг/мл", price: 850 },

  // Hormones
  { id: 23, name: "ЛГ (Лютеинизирующий гормон)", category: "Гормоны", unit: "мЕд/мл", price: 450 },
  { id: 24, name: "ФСГ (Фолликулостимулирующий гормон)", category: "Гормоны", unit: "мЕд/мл", price: 450 },
  { id: 25, name: "Пролактин", category: "Гормоны", unit: "мЕд/л", price: 450 },
  { id: 26, name: "Прогестерон", category: "Гормоны", unit: "нг/мл", price: 450 },
  { id: 27, name: "Эстрадиол (Е2)", category: "Гормоны", unit: "пг/мл", price: 450 },
  { id: 28, name: "Тестостерон свободный", category: "Гормоны", unit: "пг/мл", price: 800 },
  { id: 29, name: "Тестостерон общий", category: "Гормоны", unit: "нг/дл", price: 450 },
  { id: 30, name: "ГСПГ", category: "Гормоны", unit: "нмоль/л", price: 500 },
  { id: 31, name: "DHEA-S", category: "Гормоны", unit: "мкг/дл", price: 500 },
  { id: 32, name: "СТГ (Соматотропный гормон)", category: "Гормоны", unit: "нг/мл", price: 600 },
  { id: 33, name: "ИФР-1 (Соматомедин С)", category: "Гормоны", unit: "нг/мл", price: 1200 },
  { id: 34, name: "Кортизол (кровь)", category: "Гормоны", unit: "нмоль/л", price: 500 },
  { id: 35, name: "Кортизол (слюна)", category: "Гормоны", unit: "нг/мл", price: 800 },

  // Thyroid
  { id: 36, name: "ТТГ (Тиреотропный гормон)", category: "Щитовидная железа", unit: "мЕд/л", price: 450 },
  { id: 37, name: "Т3 свободный", category: "Щитовидная железа", unit: "пмоль/л", price: 450 },
  { id: 38, name: "Т4 свободный", category: "Щитовидная железа", unit: "пмоль/л", price: 450 },
  { id: 39, name: "Анти-ТГ", category: "Щитовидная железа", unit: "Ед/мл", price: 550 },
  { id: 40, name: "Анти-ТПО", category: "Щитовидная железа", unit: "Ед/мл", price: 550 },
  { id: 41, name: "УЗИ щитовидной железы", category: "Инструментальные", unit: "-", price: 1500 },

  // Minerals
  { id: 49, name: "Кальций общий", category: "Минералы", unit: "ммоль/л", price: 280 },
  { id: 50, name: "Магний", category: "Минералы", unit: "ммоль/л", price: 280 },
  { id: 51, name: "Фосфор неорганический", category: "Минералы", unit: "ммоль/л", price: 260 },
  { id: 52, name: "Кальций ионизированный", category: "Минералы", unit: "ммоль/л", price: 350 },
  { id: 54, name: "Церулоплазмин (Обмен меди)", category: "Минералы", unit: "мг/дл", price: 600 },
  { id: 60, name: "Калий", category: "Минералы", unit: "ммоль/л", price: 280 },
  { id: 61, name: "Натрий", category: "Минералы", unit: "ммоль/л", price: 280 },

  // Bone
  { id: 66, name: "Beta-Cross laps", category: "Костная ткань", unit: "нг/мл", price: 1100 },
  { id: 67, name: "Остеокальцин", category: "Костная ткань", unit: "нг/мл", price: 900 },
  { id: 68, name: "Паратгормон", category: "Костная ткань", unit: "пг/мл", price: 650 },

  // Tumor Markers
  { id: 69, name: "ПСА общий", category: "Онкомаркеры", unit: "нг/мл", price: 500 },
  { id: 70, name: "ПСА свободный", category: "Онкомаркеры", unit: "нг/мл", price: 500 },
  { id: 71, name: "СА 125", category: "Онкомаркеры", unit: "Ед/мл", price: 600 },
  { id: 72, name: "CA 15-3", category: "Онкомаркеры", unit: "Ед/мл", price: 600 },
];

export const ANALYSIS_TEMPLATES = [
  { 
    id: "thyroid-full", 
    title: "Щитовидная железа (Полный)", 
    description: "Расширенное обследование функции щитовидной железы включая УЗИ", 
    biomarkers: [36, 38, 40, 37, 39, 41] 
  },
  { 
    id: "thyroid-std", 
    title: "Щитовидная железа (Стандарт)", 
    description: "Скрининговое обследование функции щитовидной железы", 
    biomarkers: [36, 38, 40] 
  },
  { 
    id: "metabolic-weight", 
    title: "Избыточный вес", 
    description: "Комплексная оценка метаболизма при лишнем весе", 
    biomarkers: [18, 19, 42, 43, 45, 3, 4, 14, 15, 10, 6, 8, 7, 36, 38, 40, 24, 23, 25, 27, 29, 31] 
  },
  { 
    id: "cardio-risk", 
    title: "Кардиориск", 
    description: "Оценка риска сердечно-сосудистых заболеваний", 
    biomarkers: [10, 6, 8, 7, 46, 47, 14, 1, 48, 9] 
  },
  { 
    id: "vitamins-minerals", 
    title: "Витамины и микроэлементы", 
    description: "Базовый дефицитарный скрининг", 
    biomarkers: [20, 49, 50, 51, 52, 53, 54, 55, 56] 
  },
  { 
    id: "liver-check", 
    title: "Обследование печени", 
    description: "Оценка функции печени и желчевыводящих путей", 
    biomarkers: [18, 19, 42, 57, 43, 58, 3, 4, 45, 44] 
  },
  { 
    id: "kidney-check", 
    title: "Обследование почек", 
    description: "Оценка выделительной функции почек", 
    biomarkers: [59, 16, 17, 60, 61, 49, 50, 51, 62] 
  },
  { 
    id: "anemia-check", 
    title: "Анемия", 
    description: "Диагностика железодефицитных и B12-дефицитных состояний", 
    biomarkers: [5, 63, 53, 64, 11, 65, 55, 56] 
  },
  { 
    id: "osteoporosis", 
    title: "Остеопороз", 
    description: "Оценка состояния костной ткани и обмена кальция", 
    biomarkers: [66, 67, 68, 49, 51] 
  },
  { 
    id: "mens-health", 
    title: "Мужское здоровье", 
    description: "Скрининг для мужчин (включая ПСА)", 
    biomarkers: [5, 6, 7, 8, 10, 14, 69, 70] 
  },
  { 
    id: "womens-health", 
    title: "Женское здоровье", 
    description: "Скрининг для женщин (включая онкомаркеры)", 
    biomarkers: [5, 6, 7, 8, 10, 14, 71, 72] 
  },
  { 
    id: "diabetes", 
    title: "Диабет", 
    description: "Контроль углеводного обмена", 
    biomarkers: [14, 15, 13, 73, 74] 
  },
  { 
    id: "panel-menopause", 
    title: "Менопауза", 
    description: "Контроль здоровья в период менопаузы", 
    biomarkers: [24, 23, 27, 36, 38, 6, 14, 66] 
  },
  { 
    id: "panel-pregnancy", 
    title: "Подготовка к беременности", 
    description: "Расширенный скрининг перед зачатием", 
    biomarkers: [5, 11, 36, 56, 20, 3, 14, 25, 27, 26, 18, 19] 
  }
];