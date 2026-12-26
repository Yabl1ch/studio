export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  priceFrom: string;
  description: string;
  tags: string[];
  url: string;
  icon: 'bot' | 'miniapp' | 'ai' | 'windows' | 'server' | 'landing';
}

export interface PortfolioItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  demoUrl?: string;
  demoLabel?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: 'message' | 'layers' | 'rocket';
}

export interface ContactLink {
  id: string;
  label: string;
  handle: string;
  description: string;
  url: string;
  icon: 'telegram' | 'channel' | 'kwork' | 'github';
}

export const PROFILE = {
  brand: 'Yabl1ch Studio',
  name: 'Максим (Yabl1ch)',
  roleBadge: 'Открыт к новым проектам',
  subtitle:
    'Делаю Telegram-ботов, Mini Apps, Discord-ботов, скрипты автоматизации, утилиты для Windows и лендинги под ключ',
  avatar: './images/avatar.webp',
  links: {
    kwork: 'https://kwork.ru/user/yabl1ch',
    miniApp: 'https://t.me/yabl1ch_demo_bot',
    channel: 'https://t.me/yabl1ch_works',
    telegram: 'https://t.me/Yabl1ch',
    github: 'https://github.com/Yabl1ch',
  },
} as const;

export const HERO_HIGHLIGHTS = [
  {
    label: 'Формат работы',
    value: 'Под ключ',
    note: 'От обсуждения логики до запуска и проверки',
  },
  {
    label: 'Прозрачность',
    value: 'Живое демо',
    note: 'Показываю результат в работе до финальной сдачи',
  },
  {
    label: 'Поддержка',
    value: 'Запуск 24/7',
    note: 'Настройка на VPS или передача готовой сборки',
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'telegram-bots',
    index: '01',
    title: 'Telegram-боты',
    priceFrom: 'от 1 500 ₽',
    description:
      'Приём заявок, пошаговые анкеты, каталоги услуг, рассылки, админ-панели и интеграции с таблицами или CRM.',
    tags: ['Заявки и продажи', 'Меню и база', 'Уведомления'],
    url: 'https://kwork.ru/script-programming/55769899/sdelayu-telegram-bota-pod-klyuch-dlya-zayavok-prodazh-i-zadach',
    icon: 'bot',
  },
  {
    id: 'telegram-mini-apps',
    index: '02',
    title: 'Telegram Mini Apps',
    priceFrom: 'от 2 500 ₽',
    description:
      'Полноценные веб-приложения внутри Telegram: интерактивные витрины, корзины, калькуляторы и онлайн-запись.',
    tags: ['Каталог и запись', 'Адаптив под мобильные', 'Связка с ботом'],
    url: 'https://kwork.ru/script-programming/55770275/sdelayu-telegram-mini-app-pod-klyuch-katalog-zapis-bot',
    icon: 'miniapp',
  },
  {
    id: 'ai-consultants',
    index: '03',
    title: 'ИИ-боты консультанты',
    priceFrom: 'от 2 000 ₽',
    description:
      'Умные ассистенты на базе нейросетей в Telegram: отвечают по вашей базе знаний, консультируют по прайсу и передают лиды.',
    tags: ['База знаний', 'Ответы 24/7', 'Передача менеджеру'],
    url: 'https://kwork.ru/script-programming/55773600/sdelayu-ii-bota-konsultanta-na-baze-neyroseti-v-telegram',
    icon: 'ai',
  },
  {
    id: 'windows-and-chrome',
    index: '04',
    title: 'Программы для Windows и Chrome-расширения',
    priceFrom: 'от 1 500 ₽',
    description:
      'Настольные утилиты с аккуратным интерфейсом и расширения для браузера под конкретные рабочие сценарии.',
    tags: ['EXE под Windows', 'Chrome Extension', 'Понятный UI'],
    url: 'https://kwork.ru/software/55770426/sdelayu-programmu-ili-utilitu-dlya-windows-pod-vashi-zadachi',
    icon: 'windows',
  },
  {
    id: 'automation-and-server',
    index: '05',
    title: 'Скрипты автоматизации и запуск на сервере 24/7',
    priceFrom: 'от 500 ₽',
    description:
      'Автоматизация рутинных действий, обработка файлов и таблиц, а также надёжный деплой ботов на VPS с автоперезапуском.',
    tags: ['Linux VPS', 'Автоперезапуск', 'Парсинг и отчёты'],
    url: 'https://kwork.ru/server-administration/55773280/ustanovlyu-i-zapushchu-vashego-bota-ili-skript-na-servere-kruglosutochno',
    icon: 'server',
  },
  {
    id: 'landings-and-sites',
    index: '06',
    title: 'Лендинги и небольшие сайты',
    priceFrom: 'от 2 000 ₽',
    description:
      'Быстрые адаптивные сайты-визитки и промо-страницы с чистой структурой, плавными анимациями и удобной подачей.',
    tags: ['Адаптив ПК + мобилка', 'Быстрая загрузка', 'Деплой под ключ'],
    url: 'https://kwork.ru/website-development/55770000/sdelayu-sovremenniy-lending-ili-nebolshoy-sayt-pod-klyuch',
    icon: 'landing',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioItem[] = [
  {
    id: 'yabl1ch-miniapp',
    index: '01',
    title: 'Yabl1ch Studio Mini App',
    category: 'Telegram Mini App',
    description:
      'Интерактивный конструктор и витрина услуг внутри Telegram. Позволяет выбрать формат проекта, подключить модули, сразу увидеть ориентировочный бюджет и отправить заявку в бот.',
    tags: ['Калькулятор', 'Каталог', 'Telegram WebApp'],
    image: './images/miniapp.webp',
    demoUrl: 'https://t.me/yabl1ch_demo_bot',
    demoLabel: 'Открыть демо',
  },
  {
    id: 'concept-smilespa',
    index: '02',
    title: 'Стоматология Smile Spa',
    category: 'Концепт сайта',
    description:
      'Концепт сайта и интерактивной прайс-витрины для центра взрослой стоматологии: подбор услуг по шести направлениям, запись в три клика, блок лечения во сне и быстрая сборка обращения.',
    tags: ['Прайс-витрина', 'Подбор услуги', 'Чистый HTML/CSS/JS'],
    image: './images/concept-smilespa.webp',
    demoUrl: 'https://yabl1ch.github.io/concept-smilespa/',
    demoLabel: 'Открыть демо',
  },
  {
    id: 'concept-spetstehnika1',
    index: '03',
    title: 'Спецтехника №1',
    category: 'B2B-каталог и аренда',
    description:
      'Каталог 13 машин и калькулятор смены с переключением режима «без НДС / с НДС». Подбор спецтехники по задаче на объекте, расчёт смен и сыпучих материалов с отправкой заявки диспетчеру.',
    tags: ['13 машин в каталоге', 'Калькулятор с НДС', 'Чистый HTML/CSS/JS'],
    image: './images/concept-spetstehnika1.webp',
    demoUrl: 'https://yabl1ch.github.io/concept-spetstehnika1/',
    demoLabel: 'Открыть демо',
  },
  {
    id: 'concept-synergystom',
    index: '04',
    title: 'Синергия+Стом — стоматология в Москве',
    category: 'Концепт сайта',
    description:
      'Концепт сайта для московской клиники функциональной стоматологии: 41 реальная позиция прайса, калькулятор сметы визита, 7 врачей, реальные кейсы «до и после» и запись в 2 клика.',
    tags: ['41 позиция прайса', 'Калькулятор сметы', 'Запись в 2 клика'],
    image: './images/concept-synergystom.webp',
    demoUrl: 'https://yabl1ch.github.io/concept-synergystom/',
    demoLabel: 'Открыть демо',
  },
  {
    id: 'concept-ragnar',
    index: '05',
    title: 'RAGNAR — аренда мини-техники в Москве',
    category: 'B2B-каталог и аренда',
    description:
      'Концепт сайта для московского парка компактной спецтехники: каталог из 18 моделей (Bobcat, Case, Hitachi, JCB) с фильтрацией, подбор навесного оборудования, онлайн-конструктор смены и учёт двух баз.',
    tags: ['18 моделей в каталоге', 'Конструктор смены', 'Чистый HTML/CSS/JS'],
    image: './images/concept-ragnar.webp',
    demoUrl: 'https://yabl1ch.github.io/concept-ragnar/',
    demoLabel: 'Открыть демо',
  },
  {
    id: 'concept-pegas',
    index: '06',
    title: 'СК «Пегас» — спецтехника в Санкт-Петербурге',
    category: 'B2B-каталог и аренда',
    description:
      'Концепт сайта для петербургского парка спецтехники без посредников: подбор машин по виду работ и маркам, сборка заявки на смену для диспетчера, раздел навесного оборудования и тяжёлого демонтажа.',
    tags: ['Подбор по задачам', 'Заявка на смену', 'Чистый HTML/CSS/JS'],
    image: './images/concept-pegas.webp',
    demoUrl: 'https://yabl1ch.github.io/concept-pegas/',
    demoLabel: 'Открыть демо',
  },
  {
    id: 'b2b-design-pack',
    index: '07',
    title: 'B2B-презентации, инфографика и макеты',
    category: 'Дизайн и презентации',
    description:
      'Серия коммерческих презентаций для B2B-компаний, наглядной инфографики процессов, фирменных грамот и лого-систем. Чистая типографика, выверенная сетка слайдов и подготовка макетов под печать и экран.',
    tags: ['B2B-презентации', 'Инфографика', 'Корпоративные макеты'],
    image: './images/b2b-design-pack.webp',
    demoUrl: 'https://kwork.ru/user/yabl1ch',
    demoLabel: 'Смотреть на Kwork',
  },
  {
    id: 'yabl1ch-masker',
    index: '08',
    title: 'Yabl1ch Masker',
    category: 'Расширение Chrome',
    description:
      'Бесплатное локальное расширение для приватности на стримах, созвонах и скриншотах. Пассивный "Стриминг-мод" по всему браузеру, 6 переключателей автомаскировки, "Чёрная плашка", пипетка и чистый PNG в 1 клик.',
    tags: ['Стриминг-мод', 'Chrome MV3', 'Open Source MIT'],
    image: './images/yabl1ch-masker.webp',
    demoUrl: 'https://github.com/Yabl1ch/yabl1ch-masker/releases/tag/v1.3.0',
    demoLabel: 'Открыть релиз',
  },
  {
    id: 'demo-kryazh-workshop',
    index: '09',
    title: 'Кряж — столярная мастерская',
    category: 'Многостраничный сайт',
    description:
      '15-страничный редакционный сайт мебельной мастерской на чистом HTML, CSS и JS без конструкторов. Асимметричная сетка, таблица артикулов, интерактивный расчёт стоимости стола и плавный скролл.',
    tags: ['15 страниц', 'Калькулятор стола', 'Чистый HTML/CSS/JS'],
    image: './images/demo-kryazh-workshop.webp',
    demoUrl: 'https://yabl1ch.github.io/demo-kryazh-workshop/',
    demoLabel: 'Открыть демо',
  },
  {
    id: 'demo-valday-tehnika',
    index: '10',
    title: 'Валдай Техника — каталог спецтехники',
    category: 'B2B-каталог и аренда',
    description:
      '6-страничный B2B-каталог продажи и аренды мини-спецтехники и навесного оборудования на чистом HTML, CSS и JS. Живые фильтры каталога, карточка модели с подбором орудий, корзина-смета и расчёт смены/лизинга.',
    tags: ['6 страниц', 'Фильтры и смета', 'Калькулятор аренды'],
    image: './images/demo-valday-tehnika.webp',
    demoUrl: 'https://yabl1ch.github.io/demo-valday-tehnika/',
    demoLabel: 'Открыть демо',
  },
  {
    id: 'demo-veresk-clinic',
    index: '11',
    title: 'Вереск — стоматологическая клиника',
    category: 'Многостраничный сайт',
    description:
      '6-страничный светлый редакционный сайт частной стоматологии: интерактивный прайс с поиском и сбором предварительной сметы, фильтр врачей с записью, клинические разборы и калькулятор плана лечения.',
    tags: ['6 страниц', 'Прайс и смета', 'Запись к врачам'],
    image: './images/demo-veresk-clinic.webp',
    demoUrl: 'https://yabl1ch.github.io/demo-veresk-clinic/',
    demoLabel: 'Открыть демо',
  },
  {
    id: 'kora-roastery',
    index: '12',
    title: 'KORA ROASTERY',
    category: 'Демо-лендинг',
    description:
      'Витрина обжарочной спешелти-кофе с карточками лотов, аккуратной типографикой, плавным скроллом и точной адаптацией под телефоны и широкие экраны.',
    tags: ['Витрина лотов', 'Плавный скролл', 'Адаптив'],
    image: './images/kora-roastery.webp',
    demoUrl: 'https://yabl1ch.github.io/demo-kora-roastery/',
    demoLabel: 'Открыть демо',
  },
  {
    id: 'pulseflow',
    index: '13',
    title: 'PulseFlow',
    category: 'Демо-лендинг',
    description:
      'Интерактивный лендинг сервиса автоматизации и аналитики. Собран на модульной Bento-сетке с чёткой структурой экранов и отзывчивыми переходами.',
    tags: ['Bento-сетка', 'Интерактив', 'Высокая читаемость'],
    image: './images/pulseflow.webp',
    demoUrl: 'https://yabl1ch.github.io/demo-pulseflow/',
    demoLabel: 'Открыть демо',
  },
  {
    id: 'glyph-master',
    index: '14',
    title: 'Glyph Master',
    category: 'Веб-инструмент',
    description:
      'Локальный редактор шрифтов в браузере без подписок. Рисование глифов по сетке с калькой, живой предпросмотр фраз и экспорт сразу в TTF, OTF и WOFF2 одним ZIP-архивом.',
    tags: ['RU + EN раскладки', 'TTF / OTF / WOFF2', 'Локальная сборка'],
    image: './images/glyph-master.webp',
  },
  {
    id: 'aura-studio',
    index: '15',
    title: 'Aura Studio',
    category: 'Веб-приложение с ИИ',
    description:
      'Инструмент быстрого подбора визуального стиля перед версткой. По короткому описанию через нейросеть подбирает палитру, контрасты, шрифтовую пару и готовый дизайн-профиль.',
    tags: ['Палитры и контраст', 'Шрифтовые пары', 'Экспорт токенов'],
    image: './images/aura-studio.webp',
  },
  {
    id: 'yabl1ch-voice',
    index: '16',
    title: 'Yabl1chVoice',
    category: 'Программа для Windows',
    description:
      'Лёгкая утилита обработки голоса для Windows в реальном времени без рекламы и лишней нагрузки. Модульный тёмный интерфейс, пресеты, шумодав и 10-полосный эквалайзер.',
    tags: ['Задержка ~21 мс', '10-полосный EQ', 'Шумодав и пресеты'],
    image: './images/yabl1chvoice.webp',
  },
  {
    id: 'demo-aero-corp',
    index: '17',
    title: 'АвиаТех Групп',
    category: 'Корпоративный сайт',
    description:
      'Строгий 4-страничный корпоративный сайт для авиационной компании на чистом HTML/CSS/JS без конструкторов, с таблицей флота, разделом безопасности и формой обратной связи.',
    tags: ['HTML/CSS/JS', 'Многостраничник', 'Анти-слоп'],
    image: './images/demo-aero-corp.webp',
    demoUrl: 'https://yabl1ch.github.io/demo-aero-corp/',
    demoLabel: 'Открыть демо',
  },
  {
    id: 'demo-agro-monitor',
    index: '18',
    title: 'АгроСпутник',
    category: 'Веб-сервис мониторинга',
    description:
      'Мобильный веб-сервис спутникового мониторинга полей: интерактивная карта Leaflet (NDVI/NDMI), живой 3-дневный «Светофор опрыскивания» через Open-Meteo API и контрастный интерфейс под работу на солнце.',
    tags: ['Leaflet', 'Open-Meteo API', 'Mobile UI'],
    image: './images/demo-agro-monitor.webp',
    demoUrl: 'https://yabl1ch.github.io/demo-agro-monitor/',
    demoLabel: 'Открыть демо',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Обсуждаем задачу',
    description:
      'Разбираем, что именно нужно получить в итоге. Согласуем список функций, понятные сроки и стоимость до начала разработки.',
    icon: 'message',
  },
  {
    number: '02',
    title: 'Собираю и показываю в деле',
    description:
      'Пишу чистый рабочий вариант и отправляю живое демо или сборку на проверку. Оперативно вношу правки по вашим комментариям.',
    icon: 'layers',
  },
  {
    number: '03',
    title: 'Запускаем у вас на сервере или компьютере',
    description:
      'Помогаю развернуть бота, сайт или утилиту в рабочем окружении, настраиваю стабильную работу 24/7 и передаю краткую инструкцию.',
    icon: 'rocket',
  },
];

export const CONTACT_LINKS: ContactLink[] = [
  {
    id: 'telegram',
    label: 'Telegram',
    handle: '@Yabl1ch',
    description: 'Прямая связь по задачам и оценке',
    url: 'https://t.me/Yabl1ch',
    icon: 'telegram',
  },
  {
    id: 'channel',
    label: 'Канал с работами',
    handle: '@yabl1ch_works',
    description: 'Свежие кейсы, демо и обновления',
    url: 'https://t.me/yabl1ch_works',
    icon: 'channel',
  },
  {
    id: 'kwork',
    label: 'Kwork',
    handle: 'kwork.ru/user/yabl1ch',
    description: 'Безопасная сделка и готовые кворки',
    url: 'https://kwork.ru/user/yabl1ch',
    icon: 'kwork',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/Yabl1ch',
    description: 'Открытые демо-репозитории и код',
    url: 'https://github.com/Yabl1ch',
    icon: 'github',
  },
];
