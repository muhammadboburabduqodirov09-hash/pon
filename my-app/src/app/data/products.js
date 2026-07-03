export const mockProductsDb = {
  "samsung-galaxy-a55": {
    name: "Samsung Galaxy A55 256GB 5G",
    code: "55022",
    price: "4 299 990",
    monthlyPrice: "390 000",
    months: 12,
    inCarts: 42,
    images: [
      "/products/samsung-a55-main.jpg",
      "/products/samsung-a55-back.jpg"
    ],
    badge: "-10%",
    specs: [
      { label: "Экран", value: "6.6\" Super AMOLED, 120 Гц" },
      { label: "Встроенная память", value: "256 ГБ" },
      { label: "Оперативная память", value: "8 ГБ" },
      { label: "Основная камера", value: "50 Мп + 12 Мп + 5 Мп" },
    ],
    description: `
      <h3 style="font-weight:700;font-size:16px;margin-bottom:8px">Яркие снимки даже в темноте</h3>
      <p style="margin-bottom:12px">Смартфон оснащен продвинутой тройной камерой с искусственным интеллектом для идеальной ночной съемки, а также влагозащитой по стандарту IP67.</p>
    `,
    characteristics: [
      { label: "Бренд", value: "Samsung" },
      { label: "Операционная система", value: "Android 14" },
      { label: "Процессор", value: "Exynos 1480" },
      { label: "Емкость аккумулятора", value: "5000 мАч" },
    ],
    breadcrumbs: [
      { label: "Главная", href: "/" },
      { label: "Каталог", href: "/catalog" },
      { label: "Смартфоны и гаджеты", href: "/catalog/phones" },
    ],
  },

  "delonghi-eletta-ultra": {
    name: "Кофемашина DeLonghi Eletta Ultra ECAM470.85.MB",
    code: "47085",
    price: "15 599 000",
    monthlyPrice: "1 688 201",
    months: 12,
    inCarts: 8,
    images: [
      "/products/delonghi-main.jpg",
    ],
    badge: "New 2026",
    specs: [
      { label: "Тип", value: "Автоматическая кофемашина" },
      { label: "Используемый кофе", value: "Зерновой, Молотый" },
      { label: "Давление помпы", value: "19 бар" },
      { label: "Объем резервуара", value: "2.0 л" },
    ],
    description: `
      <h3 style="font-weight:700;font-size:16px;margin-bottom:8px">Премиальный вкус кофе дома</h3>
      <p style="margin-bottom:12px">Инновационная система LatteCrema Hot & Cool позволяет готовить идеальную молочную пенку как для горячих, так и для освежающих холодных кофейных напитков одним нажатием.</p>
    `,
    characteristics: [
      { label: "Бренд", value: "DeLonghi" },
      { label: "Мощность", value: "1450 Вт" },
      { label: "Капучинатор", value: "Автоматический" },
      { label: "Цвет", value: "Металл / Черный" },
    ],
    breadcrumbs: [
      { label: "Главная", href: "/" },
      { label: "Каталог", href: "/catalog" },
      { label: "Техника для кухни", href: "/catalog/kitchen" },
    ],
  },

  "macbook-air-m3": {
    name: "Ноутбук Apple MacBook Air 13\" M3 8GB 256GB",
    code: "13303",
    price: "14 999 990",
    monthlyPrice: "1 400 000",
    months: 12,
    inCarts: 19,
    images: [
      "/products/macbook-main.jpg",
    ],
    badge: "New 2026",
    specs: [
      { label: "Процессор", value: "Apple M3 (8-ядерный)" },
      { label: "Объем ОЗУ", value: "8 ГБ" },
      { label: "Накопитель SSD", value: "256 ГБ" },
      { label: "Диагональ экрана", value: "13.6\" Liquid Retina" },
    ],
    description: `
      <h3 style="font-weight:700;font-size:16px;margin-bottom:8px">Невероятная скорость чипа M3</h3>
      <p style="margin-bottom:12px">Суперлегкий и тонкий MacBook Air работает до 18 часов без подзарядки. С чипом M3 выполнение повседневных и профессиональных задач происходит мгновенно.</p>
    `,
    characteristics: [
      { label: "Бренд", value: "Apple" },
      { label: "Линейка", value: "MacBook Air" },
      { label: "Цвет", value: "Space Gray" },
      { label: "Время работы", value: "До 18 часов" },
    ],
    breadcrumbs: [
      { label: "Главная", href: "/" },
      { label: "Каталог", href: "/catalog" },
      { label: "Ноутбуки и компьютеры", href: "/catalog/computers" },
    ],
  }, // <-- THIS COMMA WAS MISSING!

  "artel-vcb-031b": {
    name: "Пылесос Artel VCB 0316 Black",
    code: "03160",
    price: "818 000",
    monthlyPrice: "86 571",
    months: 12,
    inCarts: 14,
    images: ["/artel.webp"],
    badge: "-24%",
    specs: [
      { label: "Тип пылесборника", value: "Циклонный фильтр / Мешок" },
      { label: "Потребляемая мощность", value: "1600 Вт" },
      { label: "Мощность всасывания", value: "320 Вт" },
      { label: "Емкость пылесборника", value: "2 л" }
    ],
    description: `
      <h3 style="font-weight:700;font-size:16px;margin-bottom:8px">Мощное всасывание и легкая очистка</h3>
      <p style="margin-bottom:12px">Компактный и маневренный пылесос Artel обеспечивает эффективную сухую уборку благодаря высокой мощности и удобному моющемуся фильтру.</p>
    `,
    characteristics: [
      { label: "Бренд", value: "Artel" },
      { label: "Тип уборки", value: "Сухая" },
      { label: "Цвет", value: "Черный" },
      { label: "Производство", value: "Узбекистан" }
    ],
    breadcrumbs: [
      { label: "Главная", href: "/" },
      { label: "Каталог", href: "/catalog" },
      { label: "Пылесосы", href: "/vacuums" }
    ]
  },
  "sony-wh1000xm5": {
    name: "Sony WH-1000XM5 Wireless Headphones",
    code: "WH1000XM5",
    price: "2 199 990",
    monthlyPrice: "199 000",
    months: 12,
    inCarts: 28,
    images: [
      "/products/sony-wh1000xm5-main.jpg",
      "/products/sony-wh1000xm5-side.jpg"
    ],
    badge: "-18%",
    badgeVariant: "discount",
    oldPrice: "2 699 990",
    specs: [
      { label: "Тип", value: "Наушники с шумоподавлением" },
      { label: "Подключение", value: "Bluetooth 5.2" },
      { label: "Время работы", value: "До 30 часов" },
      { label: "Частота", value: "4 Гц - 40 000 Гц" },
    ],
    description: `
      <h3 style="font-weight:700;font-size:16px;margin-bottom:8px">Абсолютная тишина и чистый звук</h3>
      <p style="margin-bottom:12px">Флагманские наушники Sony с инновационной системой шумоподавления и премиальным качеством звука для полного погружения в музыку.</p>
    `,
    characteristics: [
      { label: "Бренд", value: "Sony" },
      { label: "Тип наушников", value: "Накладные" },
      { label: "Микрофон", value: "Встроенный" },
      { label: "Вес", value: "250 г" },
    ],
    breadcrumbs: [
      { label: "Главная", href: "/" },
      { label: "Каталог", href: "/catalog" },
      { label: "Аудиотехника", href: "/catalog/audio" },
    ],
  },

  "samsung-55-qled": {
    name: 'Samsung 55" QLED 4K Smart TV',
    code: "55QLED",
    price: "7 499 990",
    monthlyPrice: "680 000",
    months: 12,
    inCarts: 15,
    images: [
      "/products/samsung-tv-main.jpg",
      "/products/samsung-tv-back.jpg"
    ],
    badge: "-16%",
    badgeVariant: "sale",
    oldPrice: "8 999 990",
    specs: [
      { label: "Диагональ", value: "55\" (139 см)" },
      { label: "Тип матрицы", value: "QLED" },
      { label: "Разрешение", value: "4K Ultra HD (3840 x 2160)" },
      { label: "Частота обновления", value: "120 Гц" },
    ],
    description: `
      <h3 style="font-weight:700;font-size:16px;margin-bottom:8px">Яркие цвета и идеальный контраст</h3>
      <p style="margin-bottom:12px">QLED-телевизор Samsung с технологией Quantum Dot обеспечивает потрясающую цветопередачу и глубокий черный цвет для кинематографического впечатления.</p>
    `,
    characteristics: [
      { label: "Бренд", value: "Samsung" },
      { label: "Операционная система", value: "Tizen" },
      { label: "Smart TV", value: "Да" },
      { label: "Голосовое управление", value: "Alexa, Google Assistant" },
    ],
    breadcrumbs: [
      { label: "Главная", href: "/" },
      { label: "Каталог", href: "/catalog" },
      { label: "Телевизоры", href: "/catalog/tvs" },
    ],
  },

  // Continue with remaining products...
  "apple-watch-s9": {
    name: "Apple Watch Series 9 GPS 45mm",
    code: "AW9GPS",
    price: "3 299 990",
    monthlyPrice: "299 000",
    months: 12,
    inCarts: 34,
    images: [
      "/products/apple-watch-main.jpg",
      "/products/apple-watch-side.jpg"
    ],
    specs: [
      { label: "Модель", value: "Series 9" },
      { label: "Размер", value: "45 мм" },
      { label: "GPS", value: "Да" },
      { label: "Защита", value: "WR50, IP6X" },
    ],
    description: `
      <h3 style="font-weight:700;font-size:16px;margin-bottom:8px">Ваше здоровье под контролем</h3>
      <p style="margin-bottom:12px">Умные часы Apple Watch Series 9 с датчиком кислорода в крови, измерением ЭКГ и фитнес-трекингом для активного образа жизни.</p>
    `,
    characteristics: [
      { label: "Бренд", value: "Apple" },
      { label: "Материал корпуса", value: "Алюминий" },
      { label: "Экран", value: "Retina Always-On" },
      { label: "Совместимость", value: "iPhone 8 и новее" },
    ],
    breadcrumbs: [
      { label: "Главная", href: "/" },
      { label: "Каталог", href: "/catalog" },
      { label: "Умные часы", href: "/catalog/watches" },
    ],
  },

  "dyson-v15": {
    name: "Dyson V15 Detect Absolute Cordless",
    code: "V15DETECT",
    price: "5 799 000",
    monthlyPrice: "520 000",
    months: 12,
    inCarts: 9,
    images: [
      "/products/dyson-v15-main.jpg",
      "/products/dyson-v15-accessories.jpg"
    ],
    badge: "New 2026",
    badgeVariant: "new",
    specs: [
      { label: "Тип", value: "Беспроводной пылесос" },
      { label: "Мощность", value: "240 Вт" },
      { label: "Время работы", value: "До 60 минут" },
      { label: "Объем", value: "0.77 л" },
    ],
    description: `
      <h3 style="font-weight:700;font-size:16px;margin-bottom:8px">Интеллектуальная уборка с лазером</h3>
      <p style="margin-bottom:12px">Новейший Dyson V15 с лазерным освещением показывает микрочастицы пыли, а пьезосенсор автоматически увеличивает мощность при обнаружении загрязнений.</p>
    `,
    characteristics: [
      { label: "Бренд", value: "Dyson" },
      { label: "Технология", value: "Laser Detect" },
      { label: "Фильтр", value: "HEPA" },
      { label: "Зарядка", value: "3.5 часа" },
    ],
    breadcrumbs: [
      { label: "Главная", href: "/" },
      { label: "Каталог", href: "/catalog" },
      { label: "Пылесосы", href: "/catalog/vacuums" },
    ],
  },
};