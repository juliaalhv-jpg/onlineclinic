
export interface Question {
  id: string;
  text: string;
  type: "text" | "radio" | "checkbox" | "date" | "number" | "header";
  options?: string[];
  placeholder?: string;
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
      { id: "fullname", text: "ФИО", type: "text", section: "personal" },
      { id: "profession", text: "Профессия", type: "text", section: "personal" },
      { id: "age", text: "Возраст", type: "number", section: "personal" },
      { id: "night_shifts", text: "Работаете в ночные смены?", type: "text", placeholder: "Да/Нет, график...", section: "personal" },
      { id: "dob", text: "Дата рождения", type: "date", section: "personal" },
      { id: "doctor_details", text: "Данные лечащего врача, поликлиники", type: "text", section: "personal" },
      { id: "gender", text: "Пол", type: "radio", options: ["Мужской", "Женский"], section: "personal" },
      { id: "phone", text: "Мобильный номер", type: "text", section: "personal" },
      { id: "address", text: "Адрес проживания", type: "text", section: "personal" },
      { id: "contact_permission", text: "Могу ли я контактировать с Вашим врачом в случае необходимости?", type: "radio", options: ["Да", "Нет"], section: "personal" },
      { id: "email", text: "Email", type: "text", section: "personal" }
    ]
  },
  {
    id: "health",
    title: "Состояние здоровья",
    questions: [
      { id: "health_problems", text: "Пожалуйста, перечислите проблемы со здоровьем, которые вы хотели бы решить. Укажите продолжительность каждой из них и начните с состояния, которое является для вас приоритетным.", type: "text", section: "health" },
      { id: "consulted_doctor", text: "Обращались ли по этому поводу к врачу?", type: "radio", options: ["Да", "Нет"], section: "health" },
      { id: "specialists", text: "Наблюдаетесь ли Вы у какого-либо специалиста по любому вопросу здоровья? Перечислите", type: "text", section: "health" },
      { id: "what_helps", text: "Что помогает с этой проблемой?", type: "text", section: "health" },
      { id: "what_aggravates", text: "Что усугубляет проблему?", type: "text", section: "health" },
      { id: "medications", text: "Пожалуйста, перечислите все рецептурные и безрецептурные лекарства (Название, Доза, Как часто, Как долго, Побочные эффекты)", type: "text", placeholder: "Например: Аспирин, 100мг, 1 раз в день...", section: "health" },
      { id: "supplements", text: "Укажите БАДы, которые принимаете (Название, Доза, Как часто, Как долго, Побочные эффекты)", type: "text", section: "health" },
      { id: "height", text: "Рост (см)", type: "text", section: "health" },
      { id: "weight", text: "Вес (кг)", type: "text", section: "health" },
      { id: "weight_min_max", text: "Минимальный и максимальный вес", type: "text", section: "health" },
      { id: "blood_pressure", text: "Давление", type: "text", section: "health" },
      { id: "pulse", text: "Пульс", type: "text", section: "health" },
      { id: "exams", text: "Проходили ли Вы какие-либо медицинские обследования в течение последнего года? Укажите результаты", type: "text", section: "health" },
      { id: "allergies", text: "Есть ли аллергии?", type: "text", section: "health" },
      { id: "hospitalizations", text: "Пожалуйста, укажите примерные даты госпитализации и причину госпитализации", type: "text", section: "health" },
      { id: "serious_illnesses", text: "Подробная информация о любых серьезных заболеваниях", type: "text", section: "health" }
    ]
  },
  {
    id: "family",
    title: "Здоровье семьи",
    questions: [
      { id: "living_with", text: "С кем Вы проживаете?", type: "text", section: "family" },
      { id: "children", text: "Есть ли у Вас дети? (Укажите возраст и пол)", type: "text", section: "family" },
      { id: "family_diseases", text: "Серьезные заболевания в семье (Отец, Мать, Бабушки/Дедушки, Братья/Сестры)", type: "text", placeholder: "Отец: Гипертония\nМать: ...", section: "family" }
    ]
  },
  {
    id: "lifestyle",
    title: "Образ жизни",
    questions: [
      { id: "sport", text: "Занимаетесь ли спортом?", type: "radio", options: ["Да", "Нет"], section: "lifestyle" },
      { id: "sport_type", text: "Вид спорта?", type: "text", section: "lifestyle" },
      { id: "sport_freq", text: "Сколько раз в неделю? (1-5+)", type: "text", section: "lifestyle" },
      { id: "sport_duration", text: "Как долго за раз? (<15, 15-30, 30-45, 45-60, 60+)", type: "text", section: "lifestyle" },
      { id: "sport_history", text: "Как долго занимаетесь?", type: "text", section: "lifestyle" },
      { id: "sleep_time", text: "Во сколько ложитесь спать?", type: "text", section: "lifestyle" },
      { id: "wake_time", text: "Во сколько встаете?", type: "text", section: "lifestyle" },
      { id: "rested", text: "Чувствуете себя отдохнувшим?", type: "radio", options: ["Да", "Нет"], section: "lifestyle" },
      { id: "night_waking", text: "Просыпаетесь ночью? (Время, Причина)", type: "text", section: "lifestyle" },
      { id: "relaxation", text: "Что делаете для расслабления?", type: "text", section: "lifestyle" },
      { id: "hobbies", text: "Хобби?", type: "text", section: "lifestyle" },
      { id: "smoking", text: "Вы курили/курите? (Укажите кол-во, стаж, когда бросили)", type: "text", section: "lifestyle" },
      { id: "alcohol", text: "Вы употребляете алкоголь? (Напиток, частота, кол-во)", type: "text", section: "lifestyle" },
      { id: "drugs", text: "Вы употребляете наркотики?", type: "text", section: "lifestyle" }
    ]
  },
  {
    id: "nutrition",
    title: "Питание",
    questions: [
      { id: "cravings", text: "Тянет ли на какие-либо продукты?", type: "text", section: "nutrition" },
      { id: "dislikes", text: "Какие продукты вы не любите?", type: "text", section: "nutrition" },
      { id: "hard_to_quit", text: "От каких продуктов и напитков будет труднее всего отказаться?", type: "text", section: "nutrition" },
      { id: "eating_out", text: "Как часто вы едите вне дома? Что выбираете?", type: "text", section: "nutrition" },
      { id: "takeaway", text: "Как часто берете еду на вынос? Что выбираете?", type: "text", section: "nutrition" },
      { id: "diet_type", text: "Есть ли у вас какие-то особые рекомендации по питанию (вегетарианство, безмолочное и т.д.)?", type: "text", section: "nutrition" },
      { id: "sugar_drinks", text: "Вы добавляете сахар в напитки?", type: "text", section: "nutrition" },
      { id: "salt", text: "Добавляете ли вы соль за столом или в готовку?", type: "radio", options: ["Да", "Нет"], section: "nutrition" },
      { id: "organic_percent", text: "Какой % вашего рациона составляет органик/био продукты?", type: "text", section: "nutrition" },
      { id: "shopping", text: "Где вы обычно покупаете еду?", type: "text", section: "nutrition" },
      
      { id: "freq_header", text: "Сколько раз в день вы употребляете следующее?", type: "header", section: "nutrition" },
      
      { id: "freq_raw_fruit", text: "Сырые фрукты", type: "number", section: "nutrition" },
      { id: "freq_raw_veg", text: "Сырые овощи", type: "number", section: "nutrition" },
      { id: "freq_cooked_veg", text: "Приготовленные овощи", type: "number", section: "nutrition" },
      { id: "freq_whole_bread", text: "Цельнозерновой хлеб", type: "number", section: "nutrition" },
      { id: "freq_white_bread", text: "Белый хлеб", type: "number", section: "nutrition" },
      { id: "freq_fresh_food", text: "Свежеприготовленную еду", type: "number", section: "nutrition" },
      { id: "freq_desk", text: "Едите за рабочим столом", type: "number", section: "nutrition" },
      { id: "freq_on_go", text: "Едите на ходу", type: "number", section: "nutrition" },
      { id: "freq_skip", text: "Пропускаете приемы пищи", type: "number", section: "nutrition" },
      { id: "freq_coffee", text: "Кофе (какой?)", type: "text", section: "nutrition" },
      { id: "freq_tea", text: "Чай (какой?)", type: "text", section: "nutrition" },
      { id: "freq_water", text: "Стаканов воды (какой?)", type: "text", section: "nutrition" },

      { id: "freq_red_meat", text: "Красное мясо", type: "number", section: "nutrition" },
      { id: "freq_game", text: "Дичь", type: "number", section: "nutrition" },
      { id: "freq_white_meat", text: "Белое мясо", type: "number", section: "nutrition" },
      { id: "freq_fat_fish", text: "Жирная рыба", type: "number", section: "nutrition" },
      { id: "freq_white_fish", text: "Белая рыба", type: "number", section: "nutrition" },
      { id: "freq_shellfish", text: "Моллюски", type: "number", section: "nutrition" },
      { id: "freq_soy", text: "Соя", type: "number", section: "nutrition" },
      { id: "freq_legumes", text: "Бобовые", type: "number", section: "nutrition" },
      { id: "freq_milk", text: "Молоко", type: "number", section: "nutrition" },
      { id: "freq_yogurt", text: "Йогурт", type: "number", section: "nutrition" },
      { id: "freq_cheese", text: "Сыр", type: "number", section: "nutrition" },
      { id: "freq_eggs", text: "Яйца", type: "number", section: "nutrition" },
      { id: "freq_juice", text: "Фруктовый сок", type: "number", section: "nutrition" },
      { id: "freq_dried_fruit", text: "Сухофрукты", type: "number", section: "nutrition" },
      { id: "freq_nuts", text: "Орехи", type: "number", section: "nutrition" },
      { id: "freq_seeds", text: "Семена", type: "number", section: "nutrition" },
      { id: "freq_white_rice", text: "Белый рис и макароны", type: "number", section: "nutrition" },
      { id: "freq_brown_rice", text: "Бурый рис", type: "number", section: "nutrition" },
      { id: "freq_fried", text: "Жареное", type: "number", section: "nutrition" },
      { id: "freq_grill", text: "Гриль/барбекю", type: "number", section: "nutrition" },
      { id: "freq_ready_meal", text: "Готовые магазинные блюда", type: "number", section: "nutrition" },
      { id: "freq_canned", text: "Консервы", type: "number", section: "nutrition" },
      { id: "freq_sweets", text: "Сладости", type: "number", section: "nutrition" },
      { id: "freq_chocolate", text: "Шоколад", type: "number", section: "nutrition" },
      { id: "freq_sweet_snacks", text: "Сладкие снэки", type: "number", section: "nutrition" },
      { id: "freq_salty_snacks", text: "Соленые снэки", type: "number", section: "nutrition" },
      { id: "freq_pudding", text: "Пуддинги", type: "number", section: "nutrition" }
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
