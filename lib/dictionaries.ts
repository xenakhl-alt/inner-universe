import type { Lang } from "./i18n";

export type Chapter = {
  id: string;
  index: string;
  kicker: string;
  title: string;
  text: string;
  cta?: string;
  href?: string;
};

export type Dict = {
  meta: { site: string; description: string };
  nav: {
    home: string;
    about: string;
    directions: string;
    consultations: string;
    approach: string;
    reviews: string;
    blog: string;
    faq: string;
    contacts: string;
    menu: string;
    close: string;
    language: string;
  };
  gap: string;
  proposed: string;
  emptyChapter: string;
  loader: string;
  skip: string;
  soundOn: string;
  soundOff: string;
  motionStill: string;
  motionLive: string;
  consent: string;
  consentAccept: string;
  privacyLink: string;
  chapters: Chapter[];
  services: { id: string; title: string }[];
  about: { kicker: string; title: string; lead: string; facts: string; education: string; credentials: string };
  directions: { kicker: string; title: string; lead: string };
  consultations: { kicker: string; title: string; lead: string; format: string; duration: string; price: string; languages: string; steps: string };
  approach: { kicker: string; title: string; lead: string; safetyTitle: string; safety: string[] };
  reviews: { kicker: string; title: string; empty: string };
  blog: { kicker: string; title: string; empty: string; draft: string; draftBody: string; read: string; back: string };
  faq: { kicker: string; title: string; empty: string; items: { q: string; a: string }[] };
  contacts: {
    kicker: string;
    title: string;
    lead: string;
    name: string;
    contact: string;
    message: string;
    agree: string;
    send: string;
    required: string;
    emailOrPhone: string;
    tooShort: string;
    consentNeeded: string;
    notConnected: string;
    sending: string;
    sent: string;
    failed: string;
    hours: string;
    address: string;
    channels: string;
  };
  privacy: { kicker: string; title: string; paragraphs: string[] };
  notFound: { title: string; text: string; home: string };
  footer: string;
  book: string;
  firstStep: string;
};

const ru: Dict = {
  meta: {
    site: "Ксения Хлыстова — Вселенная внутри",
    description: "Пространство психолога Ксении Хлыстовой. Тихий путь вокруг стеклянной скульптуры, внутри которой живёт сад.",
  },
  nav: {
    home: "Главная",
    about: "Обо мне",
    directions: "Направления работы",
    consultations: "Консультации",
    approach: "Мой подход",
    reviews: "Отзывы",
    blog: "Блог",
    faq: "Частые вопросы",
    contacts: "Контакты",
    menu: "Меню",
    close: "Закрыть",
    language: "Язык",
  },
  gap: "нужно заполнить",
  proposed: "черновик, ждёт подтверждения",
  emptyChapter: "Эту главу Ксения напишет сама.",
  loader: "Внутри каждого — целая вселенная",
  skip: "К содержанию",
  soundOn: "Выключить звук",
  soundOff: "Включить звук",
  motionStill: "Спокойный режим",
  motionLive: "Живое движение",
  consent: "Сайт запоминает только выбранный язык в этом браузере. Заявки никуда не уходят, пока не подключён адрес приёма.",
  consentAccept: "Понятно",
  privacyLink: "Конфиденциальность",
  chapters: [
    {
      id: "awakening",
      index: "01",
      kicker: "Awakening",
      title: "Вселенная внутри тебя",
      text: "Иногда, чтобы изменить свою жизнь, достаточно услышать себя.",
      cta: "Записаться на консультацию",
      href: "/contacts/#book",
    },
    {
      id: "discovery",
      index: "02",
      kicker: "Self-discovery",
      title: "Познакомимся ближе",
      text: "Психолог Ксения Хлыстова. Биография, образование и опыт появятся здесь её словами.",
    },
    {
      id: "emotions",
      index: "03",
      kicker: "Emotions",
      title: "С чем я помогаю",
      text: "Темы ниже предложены как черновик. Они останутся на сайте только после подтверждения.",
    },
    {
      id: "transformation",
      index: "04",
      kicker: "Transformation",
      title: "Путь к себе",
      text: "Как проходит встреча, Ксения опишет сама: от первого письма до завершающего разговора.",
    },
    {
      id: "trust",
      index: "05",
      kicker: "Trust",
      title: "Пространство доверия",
      text: "Разговор держится на конфиденциальности, уважении и эмоциональной безопасности. Личный метод работы будет добавлен отдельно.",
    },
    {
      id: "beginning",
      index: "06",
      kicker: "New beginning",
      title: "Твоя история начинается здесь",
      text: "Первый шаг — короткое письмо. Форма проверяет поля и не делает вид, что заявка ушла, пока приём не подключён.",
      cta: "Сделать первый шаг",
      href: "/contacts/#book",
    },
  ],
  services: [
    { id: "anxiety", title: "Тревога и стресс" },
    { id: "esteem", title: "Самооценка" },
    { id: "relations", title: "Отношения" },
    { id: "burnout", title: "Эмоциональное выгорание" },
    { id: "conflicts", title: "Внутренние конфликты" },
    { id: "search", title: "Поиск себя" },
    { id: "boundaries", title: "Личные границы" },
  ],
  about: {
    kicker: "Обо мне",
    title: "Ксения Хлыстова",
    lead: "Психолог. Остальной рассказ о себе ещё не передан для публикации.",
    facts: "Город, формат и языки встреч",
    education: "Образование",
    credentials: "Документы и методы",
  },
  directions: {
    kicker: "Направления",
    title: "Темы, которые можно подтвердить",
    lead: "Список собран из брифа как предложение. Это не описание услуг, пока Ксения его не утвердит.",
  },
  consultations: {
    kicker: "Консультации",
    title: "Встреча",
    lead: "Стоимость, длительность и формат не опубликованы, потому что их ещё нет в подтверждённых данных.",
    format: "Формат",
    duration: "Длительность",
    price: "Стоимость",
    languages: "Языки встречи",
    steps: "Ход работы",
  },
  approach: {
    kicker: "Подход",
    title: "Как устроено пространство",
    lead: "Личное описание метода появится после брифа. Ниже только рамка, которая уже задана для сайта.",
    safetyTitle: "Рамка разговора",
    safety: [
      "Содержание встречи не публикуется и не пересказывается.",
      "Темп задаёт человек, который пришёл.",
      "Можно остановиться, переформулировать вопрос или помолчать.",
      "Сайт не ставит диагноз и не обещает результат.",
    ],
  },
  reviews: {
    kicker: "Отзывы",
    title: "Чужие слова",
    empty: "Отзывов нет. Они появятся только если человек разрешит опубликовать свой текст.",
  },
  blog: {
    kicker: "Блог",
    title: "Записи",
    empty: "Опубликованных статей нет.",
    draft: "Черновик структуры",
    draftBody: "Здесь будет текст статьи. Сейчас это пустая страница, чтобы был готов адрес и вёрстка.",
    read: "Открыть черновик",
    back: "Все записи",
  },
  faq: {
    kicker: "Вопросы",
    title: "Частые вопросы",
    empty: "Вопросы о практике Ксения добавит сама.",
    items: [
      {
        q: "Куда уходит заявка с сайта?",
        a: "Никуда, пока в настройках не указан адрес приёма. Форма показывает это прямо, без ложного «отправлено».",
      },
      {
        q: "Что сайт сохраняет в браузере?",
        a: "Выбранный язык и, если вы включите, спокойный режим движения. Это остаётся на вашем устройстве.",
      },
    ],
  },
  contacts: {
    kicker: "Контакты",
    title: "Написать",
    lead: "Телефон, почта и мессенджеры появятся, когда их передадут для публикации.",
    name: "Имя",
    contact: "Почта или телефон",
    message: "О чём хотите поговорить",
    agree: "Я понимаю, что заявка отправится только после подключения приёма, и согласен на обработку этих полей.",
    send: "Отправить",
    required: "Заполните это поле.",
    emailOrPhone: "Нужна почта или телефон.",
    tooShort: "Напишите чуть подробнее, хотя бы пару слов.",
    consentNeeded: "Нужно согласие на обработку полей формы.",
    notConnected: "Приём заявок ещё не подключён. Письмо никуда не ушло.",
    sending: "Отправляем…",
    sent: "Заявка принята адресом, который указан в настройке.",
    failed: "Адрес приёма ответил ошибкой. Заявка не подтверждена.",
    hours: "Часы",
    address: "Адрес",
    channels: "Каналы",
  },
  privacy: {
    kicker: "Конфиденциальность",
    title: "Как сайт обращается с данными",
    paragraphs: [
      "Юридическое лицо и реквизиты оператора ещё не указаны. Пока их нет, сайт не собирает заявки на сервере.",
      "Язык интерфейса и спокойный режим хранятся в localStorage этого браузера. Их можно стереть очисткой данных сайта.",
      "Форма ничего не отправляет, если переменная NEXT_PUBLIC_FORM_ENDPOINT пуста. Успех показывается только после ответа 2xx от этого адреса.",
      "На сайте нет счётчиков и рекламных пикселей.",
      "Тексты практики, цены и отзывы публикуются только из подтверждённого брифа.",
    ],
  },
  notFound: {
    title: "Эта тропа не выросла",
    text: "Такой страницы нет. Можно вернуться к скульптуре.",
    home: "На главную",
  },
  footer: "Вселенная внутри",
  book: "Записаться на консультацию",
  firstStep: "Сделать первый шаг",
};

const en: Dict = {
  meta: {
    site: "Ksenia Khlystova — The Inner Universe",
    description: "A quiet path around a glass sculpture for the practice of psychologist Ksenia Khlystova.",
  },
  nav: {
    home: "Home",
    about: "About",
    directions: "Areas of work",
    consultations: "Consultations",
    approach: "Approach",
    reviews: "Responses",
    blog: "Journal",
    faq: "Questions",
    contacts: "Contact",
    menu: "Menu",
    close: "Close",
    language: "Language",
  },
  gap: "to be confirmed",
  proposed: "draft, awaiting confirmation",
  emptyChapter: "Ksenia will write this chapter herself.",
  loader: "Inside each person, a whole universe",
  skip: "Skip to content",
  soundOn: "Mute sound",
  soundOff: "Play sound",
  motionStill: "Calm motion",
  motionLive: "Living motion",
  consent: "The site remembers only the chosen language in this browser. A message is not sent until a receiving address is connected.",
  consentAccept: "Understood",
  privacyLink: "Privacy",
  chapters: [
    {
      id: "awakening",
      index: "01",
      kicker: "Awakening",
      title: "The universe inside you",
      text: "Sometimes, to change your life, it is enough to hear yourself.",
      cta: "Request a consultation",
      href: "/contacts/#book",
    },
    {
      id: "discovery",
      index: "02",
      kicker: "Self-discovery",
      title: "Come closer",
      text: "Psychologist Ksenia Khlystova. Biography, education, and experience will appear here in her own words.",
    },
    {
      id: "emotions",
      index: "03",
      kicker: "Emotions",
      title: "Where I can help",
      text: "The themes below are a draft. They stay only if Ksenia confirms them.",
    },
    {
      id: "transformation",
      index: "04",
      kicker: "Transformation",
      title: "The way toward yourself",
      text: "Ksenia will describe the meeting herself, from the first letter to the closing conversation.",
    },
    {
      id: "trust",
      index: "05",
      kicker: "Trust",
      title: "A room for trust",
      text: "The conversation rests on confidentiality, respect, and emotional safety. Her personal method will be added separately.",
    },
    {
      id: "beginning",
      index: "06",
      kicker: "New beginning",
      title: "Your story starts here",
      text: "The first step is a short letter. The form checks the fields and never pretends a message left while reception is disconnected.",
      cta: "Take the first step",
      href: "/contacts/#book",
    },
  ],
  services: [
    { id: "anxiety", title: "Anxiety and stress" },
    { id: "esteem", title: "Self-regard" },
    { id: "relations", title: "Relationships" },
    { id: "burnout", title: "Emotional exhaustion" },
    { id: "conflicts", title: "Inner conflicts" },
    { id: "search", title: "Searching for oneself" },
    { id: "boundaries", title: "Personal boundaries" },
  ],
  about: {
    kicker: "About",
    title: "Ksenia Khlystova",
    lead: "Psychologist. The rest of her story has not been given for publication.",
    facts: "City, format, and languages of the meeting",
    education: "Education",
    credentials: "Documents and methods",
  },
  directions: {
    kicker: "Areas",
    title: "Themes that can be confirmed",
    lead: "The list comes from the brief as a proposal. It is not a service menu until Ksenia approves it.",
  },
  consultations: {
    kicker: "Consultations",
    title: "The meeting",
    lead: "Fee, length, and format are unpublished because they are not in the confirmed facts.",
    format: "Format",
    duration: "Length",
    price: "Fee",
    languages: "Languages of the meeting",
    steps: "How the work proceeds",
  },
  approach: {
    kicker: "Approach",
    title: "How the room is held",
    lead: "A personal description of the method will follow the brief. Below is only the frame already set for the site.",
    safetyTitle: "The frame of the conversation",
    safety: [
      "What is said in a meeting is not published and not retold.",
      "The person who came sets the pace.",
      "You may stop, rephrase a question, or be quiet.",
      "The site does not diagnose and does not promise an outcome.",
    ],
  },
  reviews: {
    kicker: "Responses",
    title: "Other people's words",
    empty: "There are no responses. One appears only if a person allows their text to be published.",
  },
  blog: {
    kicker: "Journal",
    title: "Notes",
    empty: "No essays are published.",
    draft: "Structural draft",
    draftBody: "An essay will stand here. This page is empty on purpose, so the address and the layout already exist.",
    read: "Open the draft",
    back: "All notes",
  },
  faq: {
    kicker: "Questions",
    title: "Questions",
    empty: "Questions about the practice will be added by Ksenia.",
    items: [
      {
        q: "Where does a message from the site go?",
        a: "Nowhere, until a receiving address is set. The form says so directly, without a false “sent”.",
      },
      {
        q: "What does the site store in the browser?",
        a: "The chosen language and, if you turn it on, calm motion. Both stay on your device.",
      },
    ],
  },
  contacts: {
    kicker: "Contact",
    title: "Write",
    lead: "Phone, email, and messengers will appear when they are given for publication.",
    name: "Name",
    contact: "Email or phone",
    message: "What you want to talk about",
    agree: "I understand the message is sent only after reception is connected, and I agree to the processing of these fields.",
    send: "Send",
    required: "Fill in this field.",
    emailOrPhone: "An email or a phone number is needed.",
    tooShort: "Write a little more, at least a few words.",
    consentNeeded: "Consent to process the form fields is needed.",
    notConnected: "Reception is not connected yet. The letter went nowhere.",
    sending: "Sending…",
    sent: "The address configured for reception accepted the message.",
    failed: "The receiving address returned an error. The message is not confirmed.",
    hours: "Hours",
    address: "Address",
    channels: "Channels",
  },
  privacy: {
    kicker: "Privacy",
    title: "How the site treats data",
    paragraphs: [
      "The legal entity and the operator details are not set. Until they are, the site does not collect messages on a server.",
      "Interface language and calm motion live in this browser’s localStorage. Clearing site data removes them.",
      "The form sends nothing while NEXT_PUBLIC_FORM_ENDPOINT is empty. Success appears only after an HTTP 2xx from that address.",
      "There are no analytics counters and no advertising pixels.",
      "Practice texts, fees, and responses are published only from the confirmed brief.",
    ],
  },
  notFound: {
    title: "This path did not grow",
    text: "There is no such page. You can return to the sculpture.",
    home: "Back home",
  },
  footer: "The Inner Universe",
  book: "Request a consultation",
  firstStep: "Take the first step",
};

const uz: Dict = {
  meta: {
    site: "Kseniya Xlistova — Ichki olam",
    description: "Psixolog Kseniya Xlistova amaliyoti uchun shisha haykal atrofidagi sokin yoʻl.",
  },
  nav: {
    home: "Bosh sahifa",
    about: "Men haqimda",
    directions: "Ish yoʻnalishlari",
    consultations: "Konsultatsiyalar",
    approach: "Yondashuvim",
    reviews: "Fikrlar",
    blog: "Blog",
    faq: "Savollar",
    contacts: "Aloqa",
    menu: "Menyu",
    close: "Yopish",
    language: "Til",
  },
  gap: "toʻldirish kerak",
  proposed: "qoralama, tasdiq kutilmoqda",
  emptyChapter: "Bu bobni Kseniya oʻzi yozadi.",
  loader: "Har bir inson ichida butun bir olam bor",
  skip: "Mazmunga oʻtish",
  soundOn: "Ovozni oʻchirish",
  soundOff: "Ovozni yoqish",
  motionStill: "Sokin harakat",
  motionLive: "Jonli harakat",
  consent: "Sayt shu brauzerda faqat tanlangan tilni eslab qoladi. Qabul manzili ulanmaguncha xat hech qayerga ketmaydi.",
  consentAccept: "Tushunarli",
  privacyLink: "Maxfiylik",
  chapters: [
    {
      id: "awakening",
      index: "01",
      kicker: "Awakening",
      title: "Ichingdagi olam",
      text: "Hayotingni oʻzgartirish uchun baʼzan oʻzingni eshitish kifoya.",
      cta: "Konsultatsiyaga yozilish",
      href: "/contacts/#book",
    },
    {
      id: "discovery",
      index: "02",
      kicker: "Self-discovery",
      title: "Yaqinroq tanishamiz",
      text: "Psixolog Kseniya Xlistova. Tarjimai hol, taʼlim va tajriba shu yerda uning soʻzlari bilan paydo boʻladi.",
    },
    {
      id: "emotions",
      index: "03",
      kicker: "Emotions",
      title: "Nimada yordam beraman",
      text: "Quyidagi mavzular qoralama. Ular Kseniya tasdiqlagandan keyin qoladi.",
    },
    {
      id: "transformation",
      index: "04",
      kicker: "Transformation",
      title: "Oʻzingga yoʻl",
      text: "Uchrashuv qanday oʻtishini Kseniya oʻzi yozadi: birinchi xatdan soʻnggi suhbatgacha.",
    },
    {
      id: "trust",
      index: "05",
      kicker: "Trust",
      title: "Ishonch makoni",
      text: "Suhbat maxfiylik, hurmat va hissiy xavfsizlikka tayanadi. Shaxsiy usul alohida qoʻshiladi.",
    },
    {
      id: "beginning",
      index: "06",
      kicker: "New beginning",
      title: "Tarixing shu yerdan boshlanadi",
      text: "Birinchi qadam — qisqa xat. Forma maydonlarni tekshiradi va qabul ulanmagan boʻlsa, xat ketgandek koʻrsatmaydi.",
      cta: "Birinchi qadam",
      href: "/contacts/#book",
    },
  ],
  services: [
    { id: "anxiety", title: "Xavotir va stress" },
    { id: "esteem", title: "Oʻz-oʻzini baholash" },
    { id: "relations", title: "Munosabatlar" },
    { id: "burnout", title: "Hissiy charchoq" },
    { id: "conflicts", title: "Ichki ziddiyatlar" },
    { id: "search", title: "Oʻzini izlash" },
    { id: "boundaries", title: "Shaxsiy chegaralar" },
  ],
  about: {
    kicker: "Men haqimda",
    title: "Kseniya Xlistova",
    lead: "Psixolog. Oʻzi haqidagi qolgan hikoya hali nashr uchun berilmagan.",
    facts: "Shahar, format va uchrashuv tillari",
    education: "Taʼlim",
    credentials: "Hujjatlar va usullar",
  },
  directions: {
    kicker: "Yoʻnalishlar",
    title: "Tasdiqlash mumkin boʻlgan mavzular",
    lead: "Roʻyxat brifdan taklif sifatida olingan. Kseniya maʼqullamaguncha bu xizmatlar menyusi emas.",
  },
  consultations: {
    kicker: "Konsultatsiyalar",
    title: "Uchrashuv",
    lead: "Narx, davomiylik va format tasdiqlangan maʼlumotda yoʻq, shuning uchun eʼlon qilinmagan.",
    format: "Format",
    duration: "Davomiylik",
    price: "Narx",
    languages: "Uchrashuv tillari",
    steps: "Ish qanday boradi",
  },
  approach: {
    kicker: "Yondashuv",
    title: "Makon qanday ushlanadi",
    lead: "Usulning shaxsiy tavsifi brifdan keyin yoziladi. Pastda faqat sayt uchun allaqachon qoʻyilgan romka bor.",
    safetyTitle: "Suhbat romkasi",
    safety: [
      "Uchrashuvdagi gap nashr qilinmaydi va qayta soʻzlab berilmaydi.",
      "Surʼatni kelgan odam belgilaydi.",
      "Toʻxtash, savolni qayta qoʻyish yoki jim turish mumkin.",
      "Sayt tashxis qoʻymaydi va natija vaʼda qilmaydi.",
    ],
  },
  reviews: {
    kicker: "Fikrlar",
    title: "Boshqalarning soʻzlari",
    empty: "Fikrlar yoʻq. Matn faqat odam nashrga ruxsat bersa paydo boʻladi.",
  },
  blog: {
    kicker: "Blog",
    title: "Yozuvlar",
    empty: "Nashr qilingan maqolalar yoʻq.",
    draft: "Tuzilma qoralamasi",
    draftBody: "Bu yerda maqola matni turadi. Sahifa atayin boʻsh: manzil va tartib tayyor.",
    read: "Qoralamani ochish",
    back: "Barcha yozuvlar",
  },
  faq: {
    kicker: "Savollar",
    title: "Savollar",
    empty: "Amaliyot haqidagi savollarni Kseniya oʻzi qoʻshadi.",
    items: [
      {
        q: "Saytdagi ariza qayerga ketadi?",
        a: "Qabul manzili yozilmaguncha hech qayerga. Forma buni toʻgʻridan-toʻgʻri aytadi, soxta «yuborildi» yoʻq.",
      },
      {
        q: "Sayt brauzerda nimani saqlaydi?",
        a: "Tanlangan tilni va, yoqsangiz, sokin harakatni. Ikkalasi ham qurilmangizda qoladi.",
      },
    ],
  },
  contacts: {
    kicker: "Aloqa",
    title: "Yozish",
    lead: "Telefon, pochta va messenjerlar nashr uchun berilganda paydo boʻladi.",
    name: "Ism",
    contact: "Pochta yoki telefon",
    message: "Nima haqida gaplashmoqchisiz",
    agree: "Xat faqat qabul ulangandan keyin ketishini tushunaman va shu maydonlarni qayta ishlashga roziman.",
    send: "Yuborish",
    required: "Bu maydonni toʻldiring.",
    emailOrPhone: "Pochta yoki telefon kerak.",
    tooShort: "Yana biroz yozing, kamida bir necha soʻz.",
    consentNeeded: "Forma maydonlarini qayta ishlashga rozilik kerak.",
    notConnected: "Arizalar qabuli hali ulanmagan. Xat hech qayerga ketmadi.",
    sending: "Yuborilmoqda…",
    sent: "Sozlamadagi qabul manzili arizani oldi.",
    failed: "Qabul manzili xato qaytardi. Ariza tasdiqlanmadi.",
    hours: "Soatlar",
    address: "Manzil",
    channels: "Kanallar",
  },
  privacy: {
    kicker: "Maxfiylik",
    title: "Sayt maʼlumot bilan qanday muomala qiladi",
    paragraphs: [
      "Yuridik shaxs va operator rekvizitlari koʻrsatilmagan. Ular boʻlmaguncha sayt serverda ariza yigʻmaydi.",
      "Interfeys tili va sokin rejim shu brauzerning localStorageida turadi. Sayt maʼlumotini tozalash ularni oʻchiradi.",
      "NEXT_PUBLIC_FORM_ENDPOINT boʻsh boʻlsa, forma hech narsa yubormaydi. Muvaffaqiyat faqat shu manzildan 2xx javobidan keyin koʻrinadi.",
      "Hisoblagichlar va reklama piksellari yoʻq.",
      "Amaliyot matnlari, narxlar va fikrlar faqat tasdiqlangan brifdan nashr qilinadi.",
    ],
  },
  notFound: {
    title: "Bu soʻqmoq unmagan",
    text: "Bunday sahifa yoʻq. Haykalga qaytish mumkin.",
    home: "Bosh sahifaga",
  },
  footer: "Ichki olam",
  book: "Konsultatsiyaga yozilish",
  firstStep: "Birinchi qadam",
};

export const dictionaries: Record<Lang, Dict> = { ru, en, uz };

export function dictionary(lang: Lang): Dict {
  return dictionaries[lang];
}
