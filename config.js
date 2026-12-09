// Единый конфиг архитектурного конструктора «Линия шкафа».
// Чтобы адаптировать параметры, цены или материалы, достаточно обновить этот файл.

window.WARDROBE_CONFIG = {
  workshop: {
    name: 'Линия шкафа',
    phone: '+7 495 128-40-10',
    phoneHref: 'tel:+74951284010',
    address: 'Москва, Центр дизайна Artplay, ул. Нижняя Сыромятническая, 10',
    hours: 'Ежедневно 10:00 - 21:00',
    leadTime: '14 дней',
    warranty: '5 лет',
    developerTelegram: '@an_stelmakh',
    developerTelegramUrl: 'https://t.me/an_stelmakh',
    developerGithubUrl: 'https://github.com/Pharmacis1/liniya-shkafa'
  },

  dimensions: {
    width: { min: 1200, max: 4200, step: 50, default: 2800 },
    height: { min: 2100, max: 3000, step: 10, default: 2650 },
    depth: { min: 450, max: 750, step: 10, default: 600 }
  },

  types: {
    'built-in': { id: 'built-in', label: 'Встроенный', note: 'в нишу', corpusAdd: 0 },
    corpus: { id: 'corpus', label: 'Корпусной', note: 'отдельный', corpusAdd: 32000 }
  },

  doorOptions: [2, 3, 4],

  materials: {
    oak: {
      id: 'oak',
      label: 'Шпон Дуб',
      thickness: '22 мм',
      pricePerSqm: 19400,
      swatch: '#D8C7AF',
      svgFill: '#EFE7DA',
      care: 'Сухая или слегка влажная микрофибра строго вдоль волокон'
    },
    walnut: {
      id: 'walnut',
      label: 'Шпон Орех',
      thickness: '22 мм',
      pricePerSqm: 23800,
      swatch: '#6E523D',
      svgFill: '#DCD2C7',
      care: 'Мягкая салфетка без абразивов; беречь от прямого солнца'
    },
    cashmere: {
      id: 'cashmere',
      label: 'Эмаль Кашемир',
      thickness: '19 мм',
      pricePerSqm: 16900,
      swatch: '#DDD6CB',
      svgFill: '#F4F1EC',
      care: 'Влажная микрофибра и нейтральный pH-состав без спирта'
    },
    mirror: {
      id: 'mirror',
      label: 'Зеркало графит',
      thickness: '4 мм + профиль',
      pricePerSqm: 14500,
      swatch: '#9FA5A8',
      svgFill: '#E6E9EB',
      care: 'Безаммиачный спрей для стёкол и мягкая замшевая ткань'
    },
    glass: {
      id: 'glass',
      label: 'Тонированное стекло',
      thickness: '4 мм закалённое',
      pricePerSqm: 17200,
      swatch: '#4B5054',
      svgFill: '#DCE0E2',
      care: 'Безворсовая салфетка; исключить точечные удары в торец'
    }
  },

  profiles: {
    black: { id: 'black', label: 'Чёрный мат', price: 0, stroke: '#111111' },
    silver: { id: 'silver', label: 'Серебро анодированное', price: 0, stroke: '#7B7B77' },
    brass: { id: 'brass', label: 'Матовая латунь', price: 6800, stroke: '#9F804E' }
  },

  interiors: {
    base: {
      id: 'base',
      label: 'Базовое · Полки и две штанги',
      short: 'Базовое',
      price: 0,
      badge: 'включено'
    },
    dressing: {
      id: 'dressing',
      label: 'Гардеробное · Выдвижные ящики и брючница',
      short: 'Гардеробное',
      price: 28000,
      badge: '+28 000 ₽'
    },
    max: {
      id: 'max',
      label: 'Максимум · Ящики, обувница и тёплая подсветка',
      short: 'Максимум',
      price: 46000,
      badge: '+46 000 ₽'
    }
  },

  pricing: {
    systemBase: 58000,
    deliveryPrice: 12500
  },

  projects: [
    {
      id: 'sadovye',
      title: 'ЖК «Садовые кварталы» · Шпон Дуб',
      image: 'assets/project-oak.jpg',
      alt: 'Встроенный шкаф-купе в шпоне европейского дуба до потолка',
      dimsText: '3200 × 2780 × 620 мм',
      priceText: '284 000 ₽',
      preset: { type: 'built-in', width: 3200, height: 2780, depth: 620, doors: 3, material: 'oak', profile: 'black', interior: 'dressing' }
    },
    {
      id: 'khamovniki',
      title: 'Хамовники · Эмаль Кашемир',
      image: 'assets/project-cashmere.jpg',
      alt: 'Шкаф-купе с матовыми фасадами эмаль кашемир и тонким чёрным профилем',
      dimsText: '2600 × 2650 × 600 мм',
      priceText: '218 500 ₽',
      preset: { type: 'built-in', width: 2600, height: 2650, depth: 600, doors: 3, material: 'cashmere', profile: 'black', interior: 'base' }
    },
    {
      id: 'patriarshie',
      title: 'Патриаршие · Стекло графит',
      image: 'assets/wardrobe-glass.jpg',
      alt: 'Шкаф-купе с тонированным графитовым стеклом и внутренней подсветкой',
      dimsText: '2900 × 2700 × 650 мм',
      priceText: '265 000 ₽',
      preset: { type: 'corpus', width: 2900, height: 2700, depth: 650, doors: 4, material: 'glass', profile: 'black', interior: 'max' }
    }
  ]
};
