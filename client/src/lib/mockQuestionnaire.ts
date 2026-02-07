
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
      { id: "family_history_header", text: "Семейный медицинский анамнез: Пожалуйста, укажите любые заболевания в Вашей семье, такие как рак, диабет и аутоиммунные заболевания.", type: "header", section: "family" },
      { id: "family_mother", text: "Мать", type: "text", section: "family" },
      { id: "family_father", text: "Отец", type: "text", section: "family" },
      { id: "family_grandma_maternal", text: "Бабушка (по материнской линии)", type: "text", section: "family" },
      { id: "family_grandma_paternal", text: "Бабушка (по отцовской линии)", type: "text", section: "family" },
      { id: "family_grandpa_maternal", text: "Дед (по материнской линии)", type: "text", section: "family" },
      { id: "family_grandpa_paternal", text: "Дед (по отцовской линии)", type: "text", section: "family" },
      { id: "family_brothers", text: "Брат(ья)", type: "text", section: "family" },
      { id: "family_sisters", text: "Сестра(ы)", type: "text", section: "family" }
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
  },
  {
    id: "symptoms",
    title: "Симптомы по системам организма",
    questions: [
      { id: "sym_general_header", text: "Общее", type: "header", section: "symptoms" },
      { id: "sym_general", text: "Отметьте симптомы", type: "checkbox", section: "symptoms", options: [
        "Боль", "Стресс", "Низкая энергия", "Аллергия"
      ]},

      { id: "sym_cardio_header", text: "Сердечно-сосудистая система", type: "header", section: "symptoms" },
      { id: "sym_cardio", text: "Отметьте симптомы", type: "checkbox", section: "symptoms", options: [
        "Высокое кровяное давление", "Высокий уровень холестерина или триглицеридов", "Высокий уровень гомоцистеина",
        "Тахикардия", "Учащенное сердцебиение (более 75 ударов в минуту)", "Нерегулярное сердцебиение",
        "Боль в груди", "Одышка", "Более чем на 7 кг больше вашего идеального веса", "Варикозное расширение вен",
        "Постоянные синяки/кровотечения", "Судороги в икрах при ходьбе", "Холодные конечности"
      ]},

      { id: "sym_nervous_header", text: "Нервная система", type: "header", section: "symptoms" },
      { id: "sym_nervous", text: "Отметьте симптомы", type: "checkbox", section: "symptoms", options: [
        "Недовольны или неудовлетворены жизнью", "Страдаю депрессией/апатией/беспокойством", 
        "Страдают от отсутствия мотивации/цели", "Легко впадаю в слезы", "Легко злюсь",
        "Регулярно страдаю от нервозности", "Испытываю трудности с концентрацией внимания",
        "Плохая память", "Нарушенный сон", "Регулярные головные боли или мигрени", "Нарушение зрения",
        "Головокружение", "Обмороки", "Ощущение покалывания в руках или ногах", 
        "Склонен к изменениям настроения", "Периоды гиперактивности"
      ]},
      { id: "sym_nervous_mental", text: "История психических заболеваний. Укажите, какие", type: "text", section: "symptoms" },

      { id: "sym_liver_header", text: "Печень", type: "header", section: "symptoms" },
      { id: "sym_liver", text: "Отметьте симптомы", type: "checkbox", section: "symptoms", options: [
        "Усталость", "Периодические головные боли", "Кожные высыпания", "Плохая переносимость алкоголя",
        "Трудности с концентрацией внимания", "Боли в суставах", "Чувствительность к химическим веществам или запахам",
        "Желтизна белков глаз", "Неприятный запах изо рта", "Запах тела", "Плохой аппетит по утрам",
        "Боль между лопатками, не связанная с травмой мышц"
      ]},

      { id: "sym_digest_header", text: "Пищеварение", type: "header", section: "symptoms" },
      { id: "sym_digest", text: "Отметьте симптомы", type: "checkbox", section: "symptoms", options: [
        "Плохой аппетит", "Редко тщательно пережевываю пищу", "Неприятный запах изо рта", "Язык с белым налетом",
        "Затрудненное глотание", "Жжение в желудке", "Расстройство желудка", "Изжога", "Трудно перевариваю жирную пищу",
        "Чувство дискомфорта после еды", "Метеоризм", "Отрыжка", "Вздутие живота", "Тошнота или рвота",
        "Опорожнение кишечника реже 1 раза каждый день", "Напрягаюсь при дефекации", "Боль при дефекации",
        "Кровь в стуле", "Слизь в стуле", "Стул плавает", "Стул с неприятным запахом", "Запор", "Диарея",
        "Геморрой", "Анальное раздражение"
      ]},
      { id: "sym_digest_detail", text: "Склонен к расстройству желудка, спазмам или боли. Укажите", type: "text", section: "symptoms" },
      { id: "sym_antibiotics", text: "Курс антибиотиков", type: "checkbox", section: "symptoms", options: [
        "Курс антибиотиков за последний год", "Длительный курс антибиотиков в течение жизни"
      ]},

      { id: "sym_urinary_header", text: "Мочевая Система", type: "header", section: "symptoms" },
      { id: "sym_urinary", text: "Отметьте симптомы", type: "checkbox", section: "symptoms", options: [
        "Частые позывы к мочеиспусканию", "Боль или жжение при мочеиспускании", "Кровь в моче",
        "Боль в спине в области почек", "Затрудненное начало мочеиспускания", "Слабая струя или моча или подтекание",
        "Недержание", "Зловонный запах мочи", "Моча темного цвета"
      ]},

      { id: "sym_skin_header", text: "Кожа, Волосы, Глаза", type: "header", section: "symptoms" },
      { id: "sym_skin", text: "Отметьте симптомы", type: "checkbox", section: "symptoms", options: [
        "Сухая или зудящая кожа", "Жирная кожа", "Акне", "Экзема", "Дерматит или сыпь",
        "Грибковая инфекция кожи", "Псориаз", "Прыщи на тыльной стороне рук", "Трещины на губах",
        "Герпес", "Сухие, ломкие, ребристые, слоящиеся ногти", "Выпадение волос", "Перхоть",
        "Изменения состояния волос", "Преждевременная седина", "Сухость, зуд или жжение в глазах",
        "Чувствительность к яркому свету", "Боль в глазах", "Плохое ночное зрение", "Катаракта"
      ]},

      { id: "sym_thyroid_header", text: "Щитовидная железа", type: "header", section: "symptoms" },
      { id: "sym_thyroid", text: "Отметьте симптомы", type: "checkbox", section: "symptoms", options: [
        "Низкая энергия или усталость", "Необычное увеличение веса", "Трудно похудеть", "Склонность к замерзанию",
        "Тяжело вставать по утрам", "Депрессия или апатия", "Сухие волосы", "Поредение волос", "Истончение бровей",
        "Сухая кожа", "Бесплодие или выкидыши в анамнезе", "Хриплый голос", "Низкое кровяное давление",
        "Низкое половое влечение", "Выпученные глазные яблоки", "Чувство жара", "Необычная потеря веса",
        "Трудно набрать вес", "Высокий аппетит", "Гиперактивность", "Нервозность"
      ]},

      { id: "sym_adrenal_header", text: "Надпочечники, Сахар в крови", type: "header", section: "symptoms" },
      { id: "sym_adrenal", text: "Отметьте симптомы", type: "checkbox", section: "symptoms", options: [
        "Энергия ниже, чем раньше", "Бессонница", "Проблемы со сном", "Нужно больше 8 часов сна",
        "Трудно вставать по утрам", "Нужен кофе, чай или сигареты, чтобы взбодриться утром", "Нужно часто есть",
        "Чувствуете головокружение или раздражительность при пропуске еды", "Чрезмерная потливость",
        "Чрезмерная жажда", "Чрезмерное мочеиспускание", "Низкая концентрация", "Перепады настроения",
        "Тревога", "Тяга к сладкой крахмалистой пище", "Тяга к алкоголю", "Тяга к стимуляторам",
        "Ощущение головокружения при вставании", "Чувство вины при расслаблении", "Постоянная потребность в достижениях",
        "Чувствуете неясность в отношении своих жизненных целей", "Чувствую раздражительность/нетерпимость к другим",
        "Легко выходите из себя", "Работаю усерднее, чем большинство людей", "Часто выполняю 2-3 задания одновременно",
        "Нетерпеливы, если вас задерживают", "У вас слишком большая рабочая нагрузка", "Неспособность эффективно справляться со стрессом",
        "Невозможно расслабиться"
      ]},
      { id: "sym_adrenal_time", text: "Упадок сил или сонливость в течение дня. Если да, то в какое время?", type: "text", section: "symptoms" },

      { id: "sym_muscle_header", text: "Скелетно-мышечный профиль", type: "header", section: "symptoms" },
      { id: "sym_muscle", text: "Отметьте симптомы", type: "checkbox", section: "symptoms", options: [
        "Скованность или боль в суставах", "Припухлость суставов", "Боль в спине", "Мышечная слабость",
        "Бурсит", "Страдаете ли вы проблемами с зубами", "Уменьшенный диапазон движения",
        "Онемение или покалывание в руках/кистях", "Боль в мышцах"
      ]},
      { id: "sym_muscle_detail", text: "Мышечные спазмы, тремор или подергивания. Укажите, когда", type: "text", section: "symptoms" },

      { id: "sym_resp_header", text: "Дыхательная Система", type: "header", section: "symptoms" },
      { id: "sym_resp", text: "Отметьте симптомы", type: "checkbox", section: "symptoms", options: [
        "Боль в ухе", "Звон в ушах", "Потеря слуха", "Склонен к простудам или грудным инфекциям",
        "Проблемы с пазухами", "Боль в горле", "Кашель", "Кашель с кровью", "Свистящее дыхание",
        "Затрудненное дыхание", "Стеснение в груди"
      ]},

      { id: "sym_immune_header", text: "Иммунитет, аллергии и пищевые непереносимости", type: "header", section: "symptoms" },
      { id: "sym_immune", text: "Отметьте симптомы", type: "checkbox", section: "symptoms", options: [
        "Заложенность или насморк", "Сенная лихорадка или чрезмерное чихание", "Экзема/дерматит",
        "Астма", "Мигрень", "Частое вздутие живота", "Отечность лица", "Темные круги под глазами",
        "Быстрые колебания веса", "Переедание", "Зуд кожи", "Аутоиммунное заболевание (напр. артрит, волчанка)",
        "Более 3 простудных заболеваний в год", "Трудно переносить простуду/инфекцию", "Склонность к молочнице или циститу",
        "Склонность к язвам во рту и/или герпесу", "Страдаю воспалительным заболеванием", "Медленное заживление ран",
        "Страдаю от воспаленных или кровоточащих десен", "Отеки в области шеи, паха или подмышек",
        "Живете в городе или на оживленной дороге", "Проводите более 2 часов в неделю в пробках",
        "Упражнения на дорогах с интенсивным движением", "Живете или работаете в задымленной атмосфере",
        "Проводите много времени перед телевизором или компьютером", "Живете около антенны сотовой связи",
        "Есть ли у вас признаки преждевременного старения"
      ]},

      { id: "sym_pituitary_header", text: "Гипофиз", type: "header", section: "symptoms" },
      { id: "sym_pituitary", text: "Отметьте симптомы", type: "checkbox", section: "symptoms", options: [
        "Чувство иррациональности или проявление иррационального поведения", "Сбой Биологических часов",
        "Измененный режим сна", "Ночные Рабочие смены", "Плохая стрессоустойчивость",
        "Серьезный гормональный дисбаланс (ПМС, щитовидная железа, надпочечники)"
      ]},

      { id: "sym_women_header", text: "Женское здоровье", type: "header", section: "symptoms" },
      { id: "sym_women_period", text: "Дата последней менструации", type: "date", section: "symptoms" },
      { id: "sym_women_start_age", text: "В каком возрасте у вас начались месячные?", type: "text", section: "symptoms" },
      { id: "sym_women_ongoing", text: "У вас все еще есть месячные?", type: "radio", options: ["Да", "Нет"], section: "symptoms" },
      { id: "sym_women_amenorrhea", text: "Страдали ли вы аменореей в прошлом?", type: "radio", options: ["Да", "Нет"], section: "symptoms" },
      { id: "sym_women_cycle_len", text: "Продолжительность цикла (дней)", type: "text", section: "symptoms" },
      { id: "sym_women_period_len", text: "Как долго длятся месячные (дней)", type: "text", section: "symptoms" },
      { id: "sym_women_regular", text: "Ваши месячные регулярны?", type: "radio", options: ["Да", "Нет"], section: "symptoms" },
      { id: "sym_women_flow", text: "Ваши месячные?", type: "radio", options: ["Обильные", "Средние", "Легкие"], section: "symptoms" },
      { id: "sym_women_clots", text: "В крови есть сгустки?", type: "radio", options: ["Да", "Нет"], section: "symptoms" },
      { id: "sym_women_pain", text: "Вы испытываете менструальные боли? (Если да, на сколько дней)", type: "text", section: "symptoms" },
      { id: "sym_women_pms", text: "Вы страдаете от ПМС? (Если да, дней до/после)", type: "text", section: "symptoms" },
      
      { id: "sym_women_pms_symptoms", text: "Симптомы ПМС", type: "checkbox", section: "symptoms", options: [
        "Перепады настроения", "Тревога/паника", "Раздражительность", "Гнев", "Разочарование",
        "Тяга к сладкому", "Головные боли", "Повышенный аппетит", "Низкая энергия", "Прибавка в весе",
        "Вздутие живота", "Боль в груди", "Отеки рук и ног", "Плаксивость", "Депрессия", "Путаница",
        "Плохой сон", "Летаргия"
      ]},
      
      { id: "sym_women_conditions", text: "Вы страдаете от:", type: "checkbox", section: "symptoms", options: [
        "Синдром поликистозных яичников/яичников", "Эндометриоз", "Фибромы", "Кисты молочной железы",
        "Проблемы с зачатием"
      ]},
      { id: "sym_women_infections", text: "Инфекции моче-половой системы - Пожалуйста, укажите", type: "text", section: "symptoms" },
      
      { id: "sym_women_menopause", text: "Вы в постменопаузе?", type: "radio", options: ["Да", "Нет"], section: "symptoms" },
      { id: "sym_women_hrt", text: "Вы используете ЗГТ (заместительная гормональная терапия)?", type: "radio", options: ["Да", "Нет"], section: "symptoms" },
      
      { id: "sym_women_menopause_symptoms", text: "Симптомы менопаузы", type: "checkbox", section: "symptoms", options: [
        "Приливы жара", "Сухость влагалища", "Перепады настроения/депрессия", "Бессонница",
        "Ночная потливость", "Чрезмерная потливость в течение дня", "Сухая кожа/волосы", "Низкое либидо"
      ]},
      
      { id: "sym_women_contra_header", text: "Контрацепция и беременность", type: "header", section: "symptoms" },
      { id: "sym_women_preg", text: "Вы сейчас беременны? (Если да, сколько недель)", type: "text", section: "symptoms" },
      { id: "sym_women_trying", text: "Вы пытаетесь забеременеть? (Если да, длительность попыток)", type: "text", section: "symptoms" },
      { id: "sym_women_contra", text: "Используете ли вы противозачаточные таблетки/инъекции или ВМС? (Если да, какой)", type: "text", section: "symptoms" },
      { id: "sym_women_miscarriage", text: "У вас когда-нибудь был выкидыш?", type: "text", section: "symptoms" },
      { id: "sym_women_termination", text: "У вас когда-нибудь было прерывание беременности?", type: "text", section: "symptoms" }
    ]
  },
  {
    id: "appearance",
    title: "Внешние признаки",
    questions: [
      { id: "nails_health", text: "Оцените здоровье ногтей от 1 до 10", type: "number", section: "appearance" },
      { id: "nails_shellac", text: "Используете ли шеллак для ногтей?", type: "radio", options: ["Да", "Нет"], section: "appearance" },
      { id: "teeth_health", text: "Оцените здоровье зубов от 1 до 10", type: "number", section: "appearance" },
      { id: "teeth_implants", text: "Есть ли зубные импланты, коронки?", type: "text", section: "appearance" },
      { id: "body_implants", text: "Есть ли грудные или иные импланты в теле?", type: "text", section: "appearance" },
      { id: "cosmetic_proc", text: "К каким косметическим процедурам прибегаете (ботокс, увеличение губ и т.д)?", type: "text", section: "appearance" },
      { id: "cosmetic_brands", text: "Какие бренды используете в уходовой и декоративной косметике?", type: "text", section: "appearance" },
      { id: "aroma_candles", text: "Используете ли ароматические свечи?", type: "radio", options: ["Да", "Нет"], section: "appearance" },
      { id: "pets", text: "Есть ли у вас домашние животные?", type: "text", section: "appearance" }
    ]
  },
  {
    id: "mental",
    title: "Ментальное здоровье",
    questions: [
      { id: "joy", text: "Что Вас радует в жизни?", type: "text", section: "mental" },
      { id: "upset", text: "Что Вас расстраивает?", type: "text", section: "mental" },
      { id: "achievement", text: "Какое самое большое достижение в Вашей жизни?", type: "text", section: "mental" },
      { id: "share_problems", text: "Делитесь ли Вы своими проблемами с близкими?", type: "radio", options: ["Да", "Нет"], section: "mental" },
      { id: "motivation", text: "Что Вас мотивирует?", type: "text", section: "mental" },
      { id: "religion", text: "Вы религиозны?", type: "radio", options: ["Да", "Нет"], section: "mental" },
      { id: "life_goal", text: "Есть ли у вас пристрастия/цель в жизни?", type: "text", section: "mental" }
    ]
  },
  {
    id: "mens_health",
    title: "Мужское здоровье",
    questions: [
      { id: "men_partner_header", text: "Напишите про здоровье партнера если планируете беременность", type: "header", section: "mens_health" },
      { id: "men_partner_diseases", text: "Есть ли хронические заболевания?", type: "text", section: "mens_health" },
      { id: "men_partner_diet", text: "Как питается партнер?", type: "text", section: "mens_health" },
      { id: "men_partner_sport", text: "Занимается ли спортом? Каким?", type: "text", section: "mens_health" },
      { id: "men_partner_job", text: "Какая у него профессия?", type: "text", section: "mens_health" },

      { id: "men_symptoms_header", text: "Отметьте, присутствуют ли следующие симптомы", type: "header", section: "mens_health" },
      { id: "men_symptoms", text: "Симптомы", type: "checkbox", section: "mens_health", options: [
        "Низкое либидо", "Потеря мотивации или драйва", "Импотенция", 
        "Облысение по мужскому типу", "Низкое количество сперматозоидов", "Плохое качество спермы"
      ]},
      { id: "men_prostate", text: "Проблемы с предстательной железой или яичками - Пожалуйста, укажите", type: "text", section: "mens_health" }
    ]
  },
  {
    id: "additional",
    title: "Дополнительно",
    questions: [
      { id: "referral", text: "Как вы узнали обо мне?", type: "text", section: "additional" },
      { id: "extra_info", text: "Если есть что-то еще, что, по вашему мнению, мы должны знать о вашем текущем состоянии здоровья или истории болезни, укажите это здесь.", type: "text", section: "additional" },
      { id: "declaration_header", text: "ДЕКЛАРАЦИЯ", type: "header", section: "additional" },
      { id: "declaration_text", text: "Я заявляю, что предоставленная информация верна, насколько мне известно, и что я не скрываю никакой информации, которая может иметь значение. Разрешаю любые действия по обработке моих ПД...", type: "text", placeholder: "Напишите 'Согласен' для подтверждения", section: "additional" }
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
