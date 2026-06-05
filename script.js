const CONTACTS = {
  phoneHref: "",
  whatsappNumber: "",
  telegramUrl: "",
  tiktokUrl: ""
};

const instagramUrl = "https://www.instagram.com/hanshatyr_restaurant?igsh=bTc3Z2l2M3Y3bnlx";

const copy = {
  ru: {
    brandSub: "Дворец торжеств",
    searchPlaceholder: "Найти зал, меню или FAQ",
    call: "Позвонить",
    navHero: "Главная",
    navHalls: "Залы",
    navMenu: "Меню",
    navCalc: "Калькулятор",
    navFaq: "FAQ",
    navContacts: "Адрес",
    heroEyebrow: "Дворец Торжеств Han Shatyr",
    heroTitle: "Han Shatyr - место вашего незабываемого дня.",
    heroLead: "Пространство для свадеб, құдалық, ұзату, шілдехана и больших семейных торжеств.",
    factCapacity: "До 450 человек",
    factHalls: "3 уникальных зала",
    factCenter: "Расположен в центре",
    heroCalc: "Рассчитать банкет",
    heroHalls: "Выбрать зал",
    hallsEyebrow: "Наши залы",
    hallsTitle: "Выберите формат торжества",
    hallsLead: "Три пространства для разных сценариев: от камерной семейной встречи до большого банкета.",
    menuEyebrow: "Банкетное меню",
    menuTitle: "Прозрачные пакеты по цене на гостя",
    menuLead: "Откройте пакет и посмотрите состав меню по основным категориям.",
    noticeTitle: "Мясо и напитки от заказчика",
    noticeText: "Эта деталь учитывается отдельно при финальном согласовании банкета.",
    calcEyebrow: "Расчет расходов",
    calcTitle: "Посчитайте ориентировочную сумму",
    calcLead: "Введите количество гостей и выберите пакет меню. Расчет можно сразу отправить администратору.",
    guestsLabel: "Количество гостей",
    packageLabel: "Тип меню",
    totalLabel: "Ориентировочная сумма",
    sendEstimate: "Отправить этот расчет Админу",
    faqEyebrow: "FAQ",
    faqTitle: "Часто задаваемые вопросы",
    contactsEyebrow: "Адрес и социальные сети",
    contactsTitle: "Свяжитесь с Han Shatyr",
    contactsLead: "Откройте карту, посмотрите видео мероприятий или отправьте расчет администратору.",
    mobileMenu: "Посмотреть меню",
    mobileReserve: "Забронировать",
    photoButton: "Посмотреть фото зала",
    packageName: "Меню",
    perGuest: "за гостя",
    reserveMessage: "Здравствуйте! Хочу забронировать дату в Han Shatyr.",
    estimateMessage: "Здравствуйте! Хочу отправить расчет банкета Han Shatyr:",
    guestsWord: "гостей",
    packageWord: "меню",
    totalWord: "сумма",
    searchEmpty: "Ничего не найдено",
    searchOpen: "Открыть",
    close: "Закрыть"
  },
  kz: {
    brandSub: "Салтанат сарайы",
    searchPlaceholder: "Зал, мәзір немесе FAQ табу",
    call: "Қоңырау",
    navHero: "Басты",
    navHalls: "Залдар",
    navMenu: "Мәзір",
    navCalc: "Есептеу",
    navFaq: "FAQ",
    navContacts: "Мекенжай",
    heroEyebrow: "Han Shatyr салтанат сарайы",
    heroTitle: "Han Shatyr - ұмытылмас күніңіз өтетін орын.",
    heroLead: "Үйлену тойы, құдалық, ұзату, шілдехана және үлкен отбасылық мерекелерге арналған кеңістік.",
    factCapacity: "450 адамға дейін",
    factHalls: "3 ерекше зал",
    factCenter: "Орталықта орналасқан",
    heroCalc: "Банкетті есептеу",
    heroHalls: "Зал таңдау",
    hallsEyebrow: "Біздің залдар",
    hallsTitle: "Мерекеңізге сай формат таңдаңыз",
    hallsLead: "Шағын отбасылық кездесуден үлкен банкетке дейін арналған үш кеңістік.",
    menuEyebrow: "Банкет мәзірі",
    menuTitle: "Әр қонаққа арналған ашық бағалар",
    menuLead: "Пакетті ашып, негізгі санаттар бойынша мәзір құрамын көріңіз.",
    noticeTitle: "Ет пен сусындар тапсырыс берушіден",
    noticeText: "Бұл тармақ банкет соңғы келісілген кезде бөлек ескеріледі.",
    calcEyebrow: "Шығынды есептеу",
    calcTitle: "Шамамен соманы есептеңіз",
    calcLead: "Қонақ санын енгізіп, мәзір пакетін таңдаңыз. Есепті әкімшіге бірден жіберуге болады.",
    guestsLabel: "Қонақ саны",
    packageLabel: "Мәзір түрі",
    totalLabel: "Шамамен сома",
    sendEstimate: "Осы есепті әкімшіге жіберу",
    faqEyebrow: "FAQ",
    faqTitle: "Жиі қойылатын сұрақтар",
    contactsEyebrow: "Мекенжай және әлеуметтік желілер",
    contactsTitle: "Han Shatyr-мен байланысыңыз",
    contactsLead: "Картаны ашыңыз, іс-шара видеоларын көріңіз немесе есепті әкімшіге жіберіңіз.",
    mobileMenu: "Мәзірді көру",
    mobileReserve: "Брондау",
    photoButton: "Зал фотосын көру",
    packageName: "Мәзір",
    perGuest: "бір қонаққа",
    reserveMessage: "Сәлеметсіз бе! Han Shatyr-да күнді брондағым келеді.",
    estimateMessage: "Сәлеметсіз бе! Han Shatyr банкет есебін жібергім келеді:",
    guestsWord: "қонақ",
    packageWord: "мәзір",
    totalWord: "сома",
    searchEmpty: "Ештеңе табылмады",
    searchOpen: "Ашу",
    close: "Жабу"
  }
};

const content = {
  ru: {
    halls: [
      {
        title: "Банкетный зал",
        capacity: "450 мест",
        image: "assets/hall-banquet.png",
        video: "assets/hall-banquet-video.mov",
        description: "Современный зал для крупных торжеств, оснащенный системой освещения и LED-экраном.",
        tags: ["Свадьбы", "Большие банкеты", "LED-экран"]
      },
      {
        title: "Малый зал 1",
        capacity: "100 мест",
        image: "assets/hall-vip.png",
        video: "assets/small-hall-1-video.mov",
        description: "Уютный зал для құдалық, ұзату, шілдехана и теплых семейных мероприятий.",
        tags: ["Құдалық", "Ұзату", "Шілдехана"]
      },
      {
        title: "Малый зал 2",
        capacity: "100 мест",
        image: "assets/hall-vip.png",
        video: "assets/vip-hall.mov",
        description: "Уютный зал для құдалық, ұзату, шілдехана и теплых семейных мероприятий.",
        tags: ["Құдалық", "Ұзату", "Шілдехана"]
      },
      {
        title: "VIP-кабинка",
        capacity: "16 мест",
        image: "assets/hall-cabin.png",
        video: "assets/hall-cabin-video.mov",
        description: "Камерное пространство для узкого круга гостей и спокойного семейного вечера.",
        tags: ["До 16 гостей", "Семейный формат", "Приватность"]
      },
    ],
    menuPackages: [
      {
        price: 8500,
        label: "8 500 тг",
        categories: [
          {title: "Холодные закуски", items: ["Мясное ассорти", "Куриный сет", "Жареная рыба", "Овощи-гриль"]},
          { title: "Салаты", items: ["Элегант", "Хе", "Хрустящие баклажаны"] },
          { title: "Выпечка", items: ["Самса", "Пирожки", "Чебуреки"] },
          { title: "Хлебная корзина", items: ["Лепешка", "Баурсаки", "Черный хлеб", "Соломка"] },
          { title: "Фрукты", items: ["Яблоки", "Мандарины", "Бананы", "Виноград"] },
          { title: "Сладости", items: ["Пирожные", "Конфеты", "Сахар"] },
          { title: "Горячие блюда", items: ["Манты"] },
          { title: "Дополнительные услуги", items: ["Музыкальное сопровождение", "LED-экран", "Баннер", "Фото/видео съемка"] },
        ]
      },
      {
        price: 8500,
        label: "8 500 тг",
        categories: [
          {title: "Холодные закуски", items: ["Мясное ассорти", "Куриный сет", "Хан-астау", "Жареная рыба", "Овощи-гриль"]},
          { title: "Салаты", items: ["Элегант", "Салат из брокколи", "Хрустящие баклажаны"] },
          { title: "Выпечка", items: ["Самса", "Пирожки с капустой", "Чебуреки"] },
          { title: "Хлебная корзина", items: ["Лепешка", "Баурсаки", "Черный хлеб", "Соломка"] },
          { title: "Фрукты", items: ["Яблоки", "Мандарины", "Бананы", "Виноград"] },
          { title: "Сладости", items: ["Пирожные", "Конфеты", "Сахар"] },
          { title: "Горячие блюда", items: ["Манты"] },
          { title: "Дополнительные услуги", items: ["Музыкальное сопровождение", "LED-экран", "Баннер", "Фото/видео съемка"] },
        ]
      },
      {
        price: 9500,
        label: "9 500 тг",
        categories: [
          {title: "Холодные закуски", items: ["Мясное ассорти", "Куриный сет",  "Жареная рыба", "Овощи-гриль", "Белая рыба и красная рыба, тарталетки, украшенные икрой"]},
          { title: "Салаты", items: ["Элегант", "Салат из брокколи", "Хрустящие баклажаны", "Овощная нарезка"] },
          { title: "Выпечка", items: ["Самса", "Пирожки с капустой", "Чебуреки"] },
          { title: "Хлебная корзина", items: ["Лепешка", "Баурсаки", "Черный хлеб", "Соломка"] },
          { title: "Фрукты", items: ["Яблоки", "Мандарины", "Бананы", "Виноград"] },
          { title: "Сладости", items: ["Пирожные", "Конфеты", "Сахар"] },
          { title: "Горячие блюда", items: ["Манты"] },
          { title: "Дополнительные услуги", items: ["Музыкальное сопровождение", "LED-экран", "Баннер", "Фото/видео съемка"] },
        ]
      },
      {
        price: 10500,
        label: "10 500 тг",
        categories: [
          {title: "Холодные закуски", items: ["Мясное ассорти", "Куриный сет", "Хан-астау", "Рыбный сет", "Жареная рыба",  "Перепелка на грилле"]},
          { title: "Салаты", items: ["Хрустящие баклажаны", "Салат с ананасом и майонезом", "Гриль-салат"] },
          { title: "Выпечка", items: ["Самса с мясом", "Пирожки с капустой", "Учпучмак куриный"] },
          { title: "Хлебная корзина", items: ["Лепешка", "Баурсаки"] },
          { title: "Фрукты", items: ["Яблоки", "Мандарины", "Бананы", "Виноград"] },
          { title: "Сладости", items: ["Микс пирогов", "Конфеты", "Шоколад Казахстан, науат"] },
          { title: "Горячие блюда", items: ["Микс: голубцы с перцем, капуста, манты розочка, уйгурские манты, рис с соусом, фри, тефтели"] },
          { title: "Дополнительные услуги", items: ["Музыкальное сопровождение", "LED-экран", "Баннер", "Фото/видео съемка"] },
        ]
      }
    ],
    faqs: [
      {
        question: "Каков размер предоплаты (задатка)?",
        answer: "Размер задатка и условия фиксации даты согласуются с администратором при бронировании."
      },
      {
        question: "Есть ли парковка?",
        answer: "Да, для гостей предусмотрена бесплатная парковка на 60 машин."
      },
      {
        question: "Какова стоимость аренды музыкальной аппаратуры?",
        answer: "Стоимость зависит от формата мероприятия и комплекта оборудования. Администратор уточнит ее при согласовании даты."
      }
    ],
    sections: [
      { id: "hero", title: "Главная", hint: "Han Shatyr" },
      { id: "halls", title: "Залы", hint: "Банкетный, VIP, кабинка" },
      { id: "menu", title: "Меню", hint: "8 500, 9 500, 10 500 тг" },
      { id: "calculator", title: "Калькулятор", hint: "Расчет суммы" },
      { id: "faq", title: "FAQ", hint: "Предоплата, парковка, музыка" },
      { id: "contacts", title: "Адрес", hint: "2GIS и соцсети" }
    ]
  },
  kz: {
    halls: [
      {
        title: "Банкет залы",
        capacity: "450 орын",
        image: "assets/hall-banquet.png",
        video: "assets/hall-banquet-video.mov",
        description: "Үлкен салтанаттарға арналған заманауи зал, жарықтандыру жүйесі және LED-экранмен жабдықталған.",
        tags: ["Үйлену тойы", "Үлкен банкет", "LED-экран"]
      },
      {
        title: "Кіші зал 1",
        capacity: "100 орын",
        image: "assets/hall-vip.png",
        video: "assets/small-hall-1-video.mov",
        description: "Құдалық, ұзату, шілдехана және жайлы отбасылық іс шараларға.",
        tags: ["Құдалық", "Ұзату", "Шілдехана"]
      },
      {
        title: "Кіші зал 2",
        capacity: "100 орын",
        image: "assets/hall-vip.png",
        video: "assets/vip-hall.mov",
        description: "Құдалық, ұзату, шілдехана және жайлы отбасылық іс шараларға.",
        tags: ["Құдалық", "Ұзату", "Шілдехана"]
      },
      {
        title: "VIP-кабинка",
        capacity: "16 орын",
        image: "assets/hall-cabin.png",
        video: "assets/hall-cabin-video.mov",
        description: "Тыныш отбасылық кешке арналған жайлы орын.",
        tags: ["16 қонаққа дейін", "Отбасылық формат", "Жеке кеңістік"]
      },
      
    ],
    menuPackages: [
      {
        price: 8500,
        label: "8 500 тг",
        categories: [
          {title: "Холодные закуски", items: ["Мясное ассорти", "Куриный сет", "Жареная рыба", "Овощи-гриль"]},
          { title: "Салаты", items: ["Элегант", "Хе", "Хрустящие баклажаны"] },
          { title: "Выпечка", items: ["Самса", "Пирожки", "Чебуреки"] },
          { title: "Хлебная корзина", items: ["Лепешка", "Баурсаки", "Черный хлеб", "Соломка"] },
          { title: "Фрукты", items: ["Яблоки", "Мандарины", "Бананы", "Виноград"] },
          { title: "Сладости", items: ["Пирожные", "Конфеты", "Сахар"] },
          { title: "Горячие блюда", items: ["Манты"] },
          { title: "Дополнительные услуги", items: ["Музыкальное сопровождение", "LED-экран", "Баннер", "Фото/видео съемка"] },
        ]
      },
      {
        price: 8500,
        label: "8 500 тг",
        categories: [
          {title: "Холодные закуски", items: ["Мясное ассорти", "Куриный сет", "Хан-астау", "Жареная рыба", "Овощи-гриль"]},
          { title: "Салаты", items: ["Элегант", "Салат из брокколи", "Хрустящие баклажаны"] },
          { title: "Выпечка", items: ["Самса", "Пирожки с капустой", "Чебуреки"] },
          { title: "Хлебная корзина", items: ["Лепешка", "Баурсаки", "Черный хлеб", "Соломка"] },
          { title: "Фрукты", items: ["Яблоки", "Мандарины", "Бананы", "Виноград"] },
          { title: "Сладости", items: ["Пирожные", "Конфеты", "Сахар"] },
          { title: "Горячие блюда", items: ["Манты"] },
          { title: "Дополнительные услуги", items: ["Музыкальное сопровождение", "LED-экран", "Баннер", "Фото/видео съемка"] },
        ]
      },
      {
        price: 9500,
        label: "9 500 тг",
        categories: [
          {title: "Холодные закуски", items: ["Мясное ассорти", "Куриный сет",  "Жареная рыба", "Овощи-гриль", "Белая рыба и красная рыба, тарталетки, украшенные икрой"]},
          { title: "Салаты", items: ["Элегант", "Салат из брокколи", "Хрустящие баклажаны", "Овощная нарезка"] },
          { title: "Выпечка", items: ["Самса", "Пирожки с капустой", "Чебуреки"] },
          { title: "Хлебная корзина", items: ["Лепешка", "Баурсаки", "Черный хлеб", "Соломка"] },
          { title: "Фрукты", items: ["Яблоки", "Мандарины", "Бананы", "Виноград"] },
          { title: "Сладости", items: ["Пирожные", "Конфеты", "Сахар"] },
          { title: "Горячие блюда", items: ["Манты"] },
          { title: "Дополнительные услуги", items: ["Музыкальное сопровождение", "LED-экран", "Баннер", "Фото/видео съемка"] },
        ]
      },
      {
        price: 10500,
        label: "10 500 тг",
        categories: [
          {title: "Холодные закуски", items: ["Мясное ассорти", "Куриный сет", "Хан-астау", "Рыбный сет", "Жареная рыба",  "Перепелка на грилле"]},
          { title: "Салаты", items: ["Хрустящие баклажаны", "Салат с ананасом и майонезом", "Гриль-салат"] },
          { title: "Выпечка", items: ["Самса с мясом", "Пирожки с капустой", "Учпучмак куриный"] },
          { title: "Хлебная корзина", items: ["Лепешка", "Баурсаки"] },
          { title: "Фрукты", items: ["Яблоки", "Мандарины", "Бананы", "Виноград"] },
          { title: "Сладости", items: ["Микс пирогов", "Конфеты", "Шоколад Казахстан, науат"] },
          { title: "Горячие блюда", items: ["Микс: голубцы с перцем, капуста, манты розочка, уйгурские манты, рис с соусом, фри, тефтели"] },
          { title: "Дополнительные услуги", items: ["Музыкальное сопровождение", "LED-экран", "Баннер", "Фото/видео съемка"] },
        ]
      }
    ],
    faqs: [
      {
        question: "Алдын ала төлем мөлшері қандай?",
        answer: "Задаток мөлшері және күнді бекіту шарттары брондау кезінде әкімшімен келісіледі."
      },
      {
        question: "Тұрақ бар ма?",
        answer: "Иә, қонақтарға 60 көлікке арналған тегін тұрақ қарастырылған."
      },
      {
        question: "Музыкалық аппаратураны жалға алу құны қандай?",
        answer: "Құны іс-шара форматына және жабдық жиынтығына байланысты. Әкімші нақтылап береді."
      }
    ],
    sections: [
      { id: "hero", title: "Басты", hint: "Han Shatyr" },
      { id: "halls", title: "Залдар", hint: "Банкет, VIP, кабинка" },
      { id: "menu", title: "Мәзір", hint: "8 500, 9 500, 10 500 тг" },
      { id: "calculator", title: "Есептеу", hint: "Соманы есептеу" },
      { id: "faq", title: "FAQ", hint: "Задаток, тұрақ, музыка" },
      { id: "contacts", title: "Мекенжай", hint: "2GIS және әлеуметтік желілер" }
    ]
  }
};

let currentLang = localStorage.getItem("hanShatyrLang") || "ru";

const state = {
  activeHall: 0
};

const elements = {
  halls: document.getElementById("hallCarousel"),
  menu: document.getElementById("menuGrid"),
  faq: document.getElementById("faqList"),
  guestCount: document.getElementById("guestCount"),
  menuPackage: document.getElementById("menuPackage"),
  total: document.getElementById("totalOutput"),
  sendEstimate: document.getElementById("sendEstimate"),
  mobileReserve: document.getElementById("mobileReserve"),
  dialog: document.getElementById("hallDialog"),
  dialogImage: document.getElementById("dialogImage"),
  dialogVideo: document.getElementById("dialogVideo"),
  dialogTitle: document.getElementById("dialogTitle"),
  dialogCapacity: document.getElementById("dialogCapacity"),
  dialogDescription: document.getElementById("dialogDescription"),
  closeDialog: document.getElementById("closeDialog"),
  siteSearch: document.getElementById("siteSearch"),
  searchResults: document.getElementById("searchResults")
};

function t(key) {
  return copy[currentLang][key] || copy.ru[key] || key;
}

function formatKzt(value) {
  const locale = currentLang === "kz" ? "kk-KZ" : "ru-RU";
  return `${new Intl.NumberFormat(locale).format(value)} тг`;
}

function encodeMessage(message) {
  return encodeURIComponent(message);
}

function buildMessageLink(message) {
  const encoded = encodeMessage(message);
  if (CONTACTS.whatsappNumber) {
    return `https://wa.me/${CONTACTS.whatsappNumber}?text=${encoded}`;
  }
  if (CONTACTS.telegramUrl) {
    return CONTACTS.telegramUrl;
  }
  return `https://api.whatsapp.com/send?text=${encoded}`;
}

function buildReserveMessage() {
  return t("reserveMessage");
}

function buildEstimateMessage(totalValue) {
  const selected = content[currentLang].menuPackages.find((item) => item.price === Number(elements.menuPackage.value));
  return [
    t("estimateMessage"),
    `${t("guestsWord")}: ${elements.guestCount.value}`,
    `${t("packageWord")}: ${selected ? selected.label : ""}`,
    `${t("totalWord")}: ${formatKzt(totalValue)}`
  ].join("\n");
}

function updateStaticText() {
  document.documentElement.lang = currentLang === "kz" ? "kk" : "ru";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });
  document.querySelectorAll(".lang-btn").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === currentLang);
  });
  elements.closeDialog.setAttribute("aria-label", t("close"));
}

function renderHalls() {
  elements.halls.innerHTML = content[currentLang].halls.map((hall, index) => `
    <article class="hall-card">
      <div class="hall-card__image">
        ${hall.video ? `
          <video muted autoplay loop playsinline preload="metadata" poster="${hall.image}" aria-label="${hall.title}">
            <source src="${hall.video}">
          </video>
        ` : `<img src="${hall.image}" alt="${hall.title}" loading="${index === 0 ? "eager" : "lazy"}">`}
        <span class="hall-card__capacity">${hall.capacity}</span>
      </div>
      <div class="hall-card__body">
        <h3>${hall.title}</h3>
        <p>${hall.description}</p>
        <div class="hall-tags">
          ${hall.tags.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
        <button class="button" type="button" data-hall-index="${index}">${t("photoButton")}</button>
      </div>
    </article>
  `).join("");
}

function renderMenu() {
  elements.menu.innerHTML = content[currentLang].menuPackages.map((item, index) => `
    <details class="menu-package" ${index === 0 ? "open" : ""}>
      <summary>
        <span>
          <span class="menu-package__name">${t("packageName")}</span>
          <span class="menu-package__price">${item.label}</span>
          <span class="menu-package__name">${t("perGuest")}</span>
        </span>
        <span class="menu-package__toggle" aria-hidden="true">+</span>
      </summary>
      <div class="menu-package__content">
        ${item.categories.map((category) => `
          <div class="menu-category">
            <strong>${category.title}</strong>
            <ul>
              ${category.items.map((dish) => `<li>${dish}</li>`).join("")}
            </ul>
          </div>
        `).join("")}
      </div>
    </details>
  `).join("");
}

function renderPackageOptions() {
  const previous = Number(elements.menuPackage.value) || 8500;
  elements.menuPackage.innerHTML = content[currentLang].menuPackages.map((item) => (
    `<option value="${item.price}">${item.label} - ${t("perGuest")}</option>`
  )).join("");
  const hasPrevious = content[currentLang].menuPackages.some((item) => item.price === previous);
  elements.menuPackage.value = hasPrevious ? String(previous) : String(content[currentLang].menuPackages[0].price);
}

function renderFaq() {
  elements.faq.innerHTML = content[currentLang].faqs.map((item, index) => `
    <details class="faq-item" ${index === 0 ? "open" : ""}>
      <summary>${item.question}</summary>
      <p>${item.answer}</p>
    </details>
  `).join("");
}

function updateCalculator() {
  const guests = Math.max(0, Math.min(450, Number(elements.guestCount.value) || 1));
  if (String(guests) !== elements.guestCount.value) {
    elements.guestCount.value = String(guests);
  }
  const price = Number(elements.menuPackage.value);
  const totalValue = guests * price;
  elements.total.querySelector("strong").textContent = formatKzt(totalValue);
  elements.sendEstimate.href = buildMessageLink(buildEstimateMessage(totalValue));
}

function updateContactLinks() {
  const phone = document.querySelector("[data-contact='phone']");
  if (phone) {
    phone.href = CONTACTS.phoneHref || "#contacts";
  }

  const tiktok = document.querySelector("[data-social='tiktok']");
  if (tiktok) {
    tiktok.href = CONTACTS.tiktokUrl || "#contacts";
    if (CONTACTS.tiktokUrl) {
      tiktok.setAttribute("target", "_blank");
    } else {
      tiktok.removeAttribute("target");
    }
  }

  elements.mobileReserve.href = buildMessageLink(buildReserveMessage());
}

function openHallDialog(index) {
  const hall = content[currentLang].halls[index];
  if (!hall) return;
  state.activeHall = index;
  if (hall.video) {
    elements.dialogImage.hidden = true;
    elements.dialogImage.removeAttribute("src");
    elements.dialogVideo.hidden = false;
    elements.dialogVideo.innerHTML = `<source src="${hall.video}">`;
    elements.dialogVideo.poster = hall.image;
    elements.dialogVideo.load();
  } else {
    elements.dialogVideo.hidden = true;
    elements.dialogVideo.pause();
    elements.dialogVideo.removeAttribute("src");
    elements.dialogVideo.innerHTML = "";
    elements.dialogImage.hidden = false;
    elements.dialogImage.src = hall.image;
    elements.dialogImage.alt = hall.title;
  }
  elements.dialogTitle.textContent = hall.title;
  elements.dialogCapacity.textContent = hall.capacity;
  elements.dialogDescription.textContent = hall.description;

  if (typeof elements.dialog.showModal === "function") {
    elements.dialog.showModal();
  } else {
    elements.dialog.setAttribute("open", "");
  }
}

function closeHallDialog() {
  elements.dialogVideo.pause();
  if (typeof elements.dialog.close === "function") {
    elements.dialog.close();
  } else {
    elements.dialog.removeAttribute("open");
  }
}

function renderSearchResults(query = "") {
  const normalized = query.trim().toLowerCase();
  const sections = content[currentLang].sections;
  const matches = normalized
    ? sections.filter((item) => `${item.title} ${item.hint}`.toLowerCase().includes(normalized))
    : sections;

  if (!matches.length) {
    elements.searchResults.innerHTML = `<button type="button" disabled>${t("searchEmpty")}</button>`;
  } else {
    elements.searchResults.innerHTML = matches.map((item) => `
      <button type="button" data-search-target="${item.id}">
        <span>${item.title}</span>
        <span>${item.hint}</span>
      </button>
    `).join("");
  }
  elements.searchResults.hidden = false;
}

function hideSearchResults() {
  window.setTimeout(() => {
    elements.searchResults.hidden = true;
  }, 120);
}

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function setActiveNav(id) {
  document.querySelectorAll("[data-section-link]").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.sectionLink === id);
  });
}

function setupObservers() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActiveNav(entry.target.id);
      }
    });
  }, {
    rootMargin: "-42% 0px -50% 0px",
    threshold: 0
  });

  document.querySelectorAll("[data-section]").forEach((section) => observer.observe(section));
}

function renderAll() {
  updateStaticText();
  renderHalls();
  renderMenu();
  renderPackageOptions();
  renderFaq();
  updateCalculator();
  updateContactLinks();
}

document.addEventListener("click", (event) => {
  const hallButton = event.target.closest("[data-hall-index]");
  if (hallButton) {
    openHallDialog(Number(hallButton.dataset.hallIndex));
  }

  const searchButton = event.target.closest("[data-search-target]");
  if (searchButton) {
    elements.siteSearch.value = "";
    elements.searchResults.hidden = true;
    scrollToSection(searchButton.dataset.searchTarget);
  }
});

document.querySelectorAll(".lang-btn").forEach((button) => {
  button.addEventListener("click", () => {
    currentLang = button.dataset.lang;
    localStorage.setItem("hanShatyrLang", currentLang);
    renderAll();
  });
});

document.querySelectorAll(".section-nav a, a[href^='#']").forEach((link) => {
  link.addEventListener("click", (event) => {
    const id = link.getAttribute("href")?.slice(1);
    if (id && document.getElementById(id)) {
      event.preventDefault();
      scrollToSection(id);
    }
  });
});

elements.guestCount.addEventListener("input", updateCalculator);
elements.menuPackage.addEventListener("change", updateCalculator);
elements.closeDialog.addEventListener("click", closeHallDialog);
elements.dialog.addEventListener("click", (event) => {
  if (event.target === elements.dialog) closeHallDialog();
});
elements.siteSearch.addEventListener("focus", () => renderSearchResults(elements.siteSearch.value));
elements.siteSearch.addEventListener("input", () => renderSearchResults(elements.siteSearch.value));
elements.siteSearch.addEventListener("blur", hideSearchResults);

renderAll();
setupObservers();
