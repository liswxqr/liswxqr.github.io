window.defaultCatalogData = [
    {
        id: "disposables",
        kicker: "Каталог",
        title: "Одноразки",
        products: [
            {
                id: "elf-bar-bc5000",
                title: "Elf Bar BC5000",
                type: "Одноразка",
                state: "in-stock",
                statusLabel: "В наличии",
                shortDescription: "Популярная линейка с яркой вкусопередачей и узнаваемой подачей на витрине.",
                image: "img/elfbar.jpg",
                flavors: ["Mango", "Cola", "Strawberry", "Blue Razz Lemon", "Watermelon Ice"],
                configurations: ["До 5000 затяжек", "USB Type-C", "Крепость: 2%", "Компактный формат"]
            },
            {
                id: "gtm-bar",
                title: "GTM Bar",
                type: "Одноразка",
                state: "out-stock",
                statusLabel: "Нет в наличии",
                shortDescription: "Компактная позиция с мягкой тягой и спокойной визуальной подачей.",
                fullDescription: "Хороший вариант для блока ассортимента, даже если товара временно нет в наличии.",
                image: "img/gtm.jpg",
                flavors: ["Mango", "Cola", "Strawberry"],
                configurations: ["Компактный корпус", "Мягкая тяга", "Для базовой витрины"]
            },
            {
                id: "lost-mary-mo5000",
                title: "Lost Mary MO5000",
                type: "Одноразка",
                state: "in-stock",
                statusLabel: "В наличии",
                shortDescription: "Премиальный визуал, насыщенные вкусы и более эффектная карточка для каталога.",
                fullDescription: "Подходит для визуально более дорогого блока одноразок без сильной перегрузки дизайна.",
                visualClass: "art-lostmary",
                fallbackText: "LOST MARY",
                flavors: ["Grape Ice", "Peach Mango", "Berry Mix", "Lemon Mint"],
                configurations: ["Премиальная линейка", "Яркий дизайн", "Средняя крепость", "Удобна для витрины"]
            },
            {
                id: "hqd-ultra-max",
                title: "HQD Ultra Max",
                type: "Одноразка",
                state: "few-stock",
                statusLabel: "Мало",
                shortDescription: "Уверенная узнаваемая позиция с понятной подачей для постоянных клиентов.",
                fullDescription: "Можно использовать как триггер дефицита: товар знакомый, но остаток ограничен.",
                visualClass: "art-hqd",
                fallbackText: "HQD",
                flavors: ["Lush Ice", "Apple Peach", "Grape", "Mint"],
                configurations: ["Ограниченный остаток", "Яркая вкусопередача", "Подходит для быстрых продаж"]
            },
            {
                id: "vozol-gear-power",
                title: "Vozol Gear Power",
                type: "Одноразка",
                state: "in-stock",
                statusLabel: "В наличии",
                shortDescription: "Более яркая карточка для ассортимента с упором на современную линейку.",
                fullDescription: "Смотрится живо в каталоге и добавляет разнообразие без смены общего дизайна.",
                visualClass: "art-vozol",
                fallbackText: "VOZOL",
                flavors: ["Energy Ice", "Cherry Cola", "Blueberry Sour", "Kiwi Passionfruit"],
                configurations: ["Современный дизайн", "Высокая автономность", "Подходит для блока новинок"]
            },
            {
                id: "chillax-neo",
                title: "Chillax Neo",
                type: "Одноразка",
                state: "in-stock",
                statusLabel: "В наличии",
                shortDescription: "Спокойная по тону карточка, хорошо балансирует более яркие товары в сетке.",
                fullDescription: "Подходит для ровного, чистого каталога без визуального шума.",
                visualClass: "art-neo",
                fallbackText: "CHILLAX",
                flavors: ["Berry Ice", "Mango Peach", "Mint", "Pineapple Coconut"],
                configurations: ["Мягкая тяга", "Сдержанный визуал", "Для аккуратного ассортимента"]
            }
        ]
    },
    {
        id: "pods",
        kicker: "Ассортимент",
        title: "Pod-системы",
        products: [
            {
                id: "lost-vape-orion",
                title: "Lost Vape Orion",
                type: "Pod-система",
                state: "in-stock",
                statusLabel: "В наличии",
                shortDescription: "Надёжная pod-система с премиальным ощущением и понятным позиционированием.",
                fullDescription: "Хорошая витринная позиция для клиента, который ищет многоразовое устройство.",
                visualClass: "art-pod",
                fallbackText: "ORION",
                flavors: ["Подходит под жидкости на солевом никотине", "Хорошо раскрывает фруктовые и десертные миксы"],
                configurations: ["Регулируемая мощность", "Премиальный корпус", "Совместимость с линейкой Orion"]
            },
            {
                id: "vaporesso-xros-3",
                title: "Vaporesso XROS 3",
                type: "Pod-система",
                state: "in-stock",
                statusLabel: "В наличии",
                shortDescription: "Одна из самых универсальных pod-систем с понятной тягой и хорошей передачей вкуса.",
                fullDescription: "Сильная базовая позиция для клиентского каталога и рекомендаций в магазине.",
                visualClass: "art-xros",
                fallbackText: "XROS",
                flavors: ["Хорошо работает с фруктовыми вкусами", "Подходит для прохладных и сладких жидкостей"],
                configurations: ["Картриджи 0.6 / 0.8 / 1.0 Ом", "USB Type-C", "Автозатяжка", "Компактный корпус"]
            },
            {
                id: "uwell-caliburn-a3",
                title: "Uwell Caliburn A3",
                type: "Pod-система",
                state: "few-stock",
                statusLabel: "Мало",
                shortDescription: "Лёгкая и удобная pod-система для тех, кто ищет аккуратный повседневный вариант.",
                fullDescription: "Хорошо работает как аккуратная и понятная позиция в блоке pod-систем.",
                visualClass: "art-caliburn",
                fallbackText: "CALIBURN",
                flavors: ["Оптимальна для солевых жидкостей", "Хорошо держит чистый вкус"],
                configurations: ["Картриджи A3", "Компактный формат", "Быстрая зарядка", "Осталось мало"]
            }
        ]
    },
    {
        id: "liquids",
        kicker: "Линейки",
        title: "Жидкости",
        products: [
            {
                id: "duall-salt",
                title: "Duall Salt",
                type: "Жидкость",
                state: "in-stock",
                statusLabel: "В наличии",
                shortDescription: "Яркие вкусы и мягкая тяга для повседневного использования.",
                fullDescription: "Хорошая линейка для раздела жидкостей, когда нужен понятный ассортимент без перегруза.",
                visualClass: "art-liquid-duall",
                fallbackText: "DUALL",
                flavors: ["Blueberry Raspberry", "Grape Ice", "Mango Peach", "Lemon Lime"],
                configurations: ["Объём: 30 мл", "Крепость: 20 мг", "Солевая жидкость"]
            },
            {
                id: "chaser-salt",
                title: "Chaser Salt",
                type: "Жидкость",
                state: "in-stock",
                statusLabel: "В наличии",
                shortDescription: "Сбалансированная линейка со спокойной подачей и чистым визуалом.",
                fullDescription: "Подходит для более ровной витрины, где не хочется слишком кричащих акцентов.",
                visualClass: "art-liquid-chaser",
                fallbackText: "CHASER",
                flavors: ["Apple Grape", "Cherry Cola", "Mint", "Berry Mix"],
                configurations: ["Объём: 30 мл", "Крепость: 20 мг / 35 мг", "Солевая база"]
            },
            {
                id: "black-mint-salt",
                title: "Black Mint Salt",
                type: "Жидкость",
                state: "in-stock",
                statusLabel: "В наличии",
                shortDescription: "Более свежая и контрастная карточка для линейки с мятным характером.",
                fullDescription: "Добавляет разнообразие в раздел жидкостей и хорошо подхватывает акцентные оттенки сайта.",
                visualClass: "art-liquid-mint",
                fallbackText: "BLACK MINT",
                flavors: ["Fresh Mint", "Blackcurrant Mint", "Lime Mint"],
                configurations: ["Объём: 30 мл", "Крепость: 20 мг", "Холодящий профиль"]
            }
        ]
    },
    {
        id: "consumables",
        kicker: "Сопутствующее",
        title: "Расходники",
        products: [
            {
                id: "xros-coil-08",
                title: "Испаритель XROS 0.8",
                type: "Расходник",
                state: "in-stock",
                statusLabel: "В наличии",
                shortDescription: "Хорошая передача вкуса и понятная позиция для владельцев линейки XROS.",
                fullDescription: "Логично связывается с pod-системами и помогает показать полноценный ассортимент.",
                visualClass: "art-consumable-xros",
                fallbackText: "XROS 0.8",
                flavors: [],
                configurations: ["Сопротивление: 0.8 Ом", "Совместимость: XROS", "Для солевых жидкостей"]
            },
            {
                id: "caliburn-a3-pod",
                title: "Картридж Caliburn A3",
                type: "Расходник",
                state: "in-stock",
                statusLabel: "В наличии",
                shortDescription: "Удобный расходник под отдельную линейку устройств, хорошо дополняет клиентский каталог.",
                fullDescription: "Нужен для ощущения полноценного ассортимента и связи между устройствами и расходниками.",
                visualClass: "art-consumable-caliburn",
                fallbackText: "A3 POD",
                flavors: [],
                configurations: ["Совместимость: Uwell Caliburn A3", "Встроенный испаритель", "Удобная замена"]
            },
            {
                id: "orion-mesh-coil",
                title: "Коил Orion Mesh",
                type: "Расходник",
                state: "few-stock",
                statusLabel: "Мало",
                shortDescription: "Небольшой, но важный расходник для тех, кто уже пользуется более продвинутыми устройствами.",
                fullDescription: "Помогает показать, что сайт уже покрывает не только устройства, но и обслуживание.",
                visualClass: "art-consumable-orion",
                fallbackText: "ORION COIL",
                flavors: [],
                configurations: ["Mesh-коил", "Совместимость: Orion", "Ограниченный остаток"]
            }
        ]
    },
    {
        id: "tobacco",
        kicker: "Полка",
        title: "Табаки",
        products: [
            {
                id: "darkside-core",
                title: "Darkside Core",
                type: "Табак",
                state: "in-stock",
                statusLabel: "В наличии",
                shortDescription: "Насыщенная крепкая линейка для тех, кто любит узнаваемую плотную подачу.",
                fullDescription: "Добавляет солидности последнему блоку каталога и визуально завершает страницу.",
                visualClass: "art-tobacco-darkside",
                fallbackText: "DARKSIDE",
                flavors: ["Supernova", "Bananapapa", "Dark Mint", "Needls"],
                configurations: ["Крепкий профиль", "Для кальянной полки", "Популярная линейка"]
            },
            {
                id: "blackburn",
                title: "Blackburn",
                type: "Табак",
                state: "in-stock",
                statusLabel: "В наличии",
                shortDescription: "Сбалансированная линейка для тех, кому нужен выразительный, но более мягкий профиль.",
                fullDescription: "Хороший второй товар в табачном блоке, чтобы раздел выглядел наполненным и живым.",
                visualClass: "art-tobacco-blackburn",
                fallbackText: "BLACKBURN",
                flavors: ["Peach Yogurt", "Apple Shock", "Mint", "Berry Jam"],
                configurations: ["Средняя крепость", "Фруктовые и десертные миксы", "Подходит для расширения полки"]
            }
        ]
    }
];

window.catalogData = window.defaultCatalogData;
