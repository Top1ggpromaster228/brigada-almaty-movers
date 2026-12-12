(() => {
  const WHATSAPP_PHONE = '77781091576';

  const TRANSLATIONS = {
    ru: {
      'meta.title': 'Бригада — Грузчики и переезды в Алматы 24/7',
      'brand.name': 'Бригада',
      'nav.builder': 'Подбор бригады',
      'nav.services': 'Услуги',
      'nav.fleet': 'Автопарк',
      'nav.process': 'Как работаем',
      'nav.faq': 'Вопросы',
      'theme.toDark': 'Тёмная',
      'theme.toLight': 'Светлая',
      'common.negotiable': 'Цена договорная',
      'hero.location': 'Алматы · круглосуточное обслуживание и срочный выезд',
      'hero.title': 'Услуги грузчиков в Алматы 24/7 — от переезда до любых подсобных работ',
      'hero.lead': 'Большой штат опытных сотрудников и проверенный автопарк. Выполняем погрузку-разгрузку, подъём стройматериалов, переезды, сборку мебели и любую неквалифицированную работу. Работаем с физлицами и по безналу.',
      'hero.ctaPrimary': 'Подобрать бригаду',
      'hero.ctaWhatsapp': 'Написать в WhatsApp',
      'hero.fact1Label': 'Выезд бригады',
      'hero.fact1Value': 'Срочный выезд 24/7',
      'hero.fact2Label': 'Стоимость',
      'hero.fact2Value': 'Цена договорная',
      'hero.fact3Label': 'Оплата',
      'hero.fact3Value': 'Наличные, Kaspi, безнал',
      'builder.title': 'Подбор бригады под задачу',
      'builder.moversLabel': 'Сколько нужно грузчиков',
      'builder.hoursLabel': 'Ориентировочное время',
      'builder.vehicleLabel': 'Транспорт',
      'builder.extrasLabel': 'Какие задачи нужно выполнить',
      'builder.summaryLabel': 'Стоимость работ',
      'builder.summaryNote': 'Назовём точную сумму по телефону или по фото за 2 минуты — без переплат и наценок посредников.',
      'builder.phoneLabel': 'Номер телефона для заказа',
      'builder.submitBtn': 'Узнать цену',
      'builder.waBtn': 'Отправить этот подбор в WhatsApp',
      'vehicle.none': 'Без машины',
      'vehicle.gazel3': 'Газель 3м',
      'vehicle.gazel4': 'Газель 4м',
      'vehicle.merc3t': '3 тонны',
      'extra.assembly': 'Мебельщики (сборка / разборка)',
      'extra.packing': 'Упаковщики и упаковка вещей',
      'extra.lift': 'Подъём стройматериалов / подсобные работы',
      'extra.rigging': 'Тяжёлое оборудование / такелаж',
      'services.title': 'Услуги и направления работы',
      'services.subtitle': 'Работаем напрямую, без посредников. Стоимость договорная — честно оцениваем объём под вашу задачу.',
      'services.colService': 'Услуга',
      'services.colDetails': 'Что входит',
      'services.colPrice': 'Условия',
      'services.pickBtn': 'Выбрать для заявки',
      'svc.loading.title': 'Погрузка, разгрузка и подъём на этаж',
      'svc.loading.tag': 'Срочный выезд 24/7',
      'svc.loading.desc': 'Подъём стройматериалов, оборудования и мебели на любой этаж, разгрузка фур, машин и контейнеров.',
      'svc.moving.title': 'Квартирные и офисные переезды',
      'svc.moving.tag': 'Под ключ',
      'svc.moving.desc': 'Полная организация переезда: вынос, погрузка, грузоперевозка по Алматы и расстановка на новом месте.',
      'svc.furniture.title': 'Мебельщики и упаковщики',
      'svc.furniture.tag': 'Со своим инструментом',
      'svc.furniture.desc': 'Профессиональная разборка и сборка мебели, бережная упаковка техники, зеркал и хрупких вещей.',
      'svc.cargo.title': 'Грузоперевозки и такелаж',
      'svc.cargo.tag': 'Любой тоннаж',
      'svc.cargo.desc': 'Подача Газелей и фургонов 3–5 тонн, перевозка сейфов, пианино, торгового и промышленного оборудования.',
      'svc.unskilled.title': 'Любая неквалифицированная работа',
      'svc.unskilled.tag': 'Разнорабочие на объект',
      'svc.unskilled.desc': 'Наши парни готовы выполнить любые подсобные задачи: расчистка участка, уборка склада, демонтаж, перенос тяжестей.',
      'svc.debris.title': 'Вывоз мусора',
      'svc.debris.tag': 'С погрузкой',
      'svc.debris.desc': 'Сбор в мешки, спуск с этажа и вывоз строительного, бытового мусора и старой мебели.',
      'fleet.title': 'Собственный автопарк по Алматы',
      'fleet.subtitle': 'Чистые фургоны с креплениями для мебели. Подаём машину вместе с бригадой.',
      'fleet.tab.gazel3.name': 'Газель 3 м',
      'fleet.tab.gazel3.meta': '9 м³ · до 1,5 т · цена договорная',
      'fleet.tab.gazel4.name': 'Газель 4 м (удлинённая)',
      'fleet.tab.gazel4.meta': '16 м³ · до 1,5 т · цена договорная',
      'fleet.tab.merc3t.name': 'Mercedes / Ивеко 3 тонны',
      'fleet.tab.merc3t.meta': '20 м³ · до 3 т · цена договорная',
      'fleet.tab.fura5t.name': 'Фургон 5 тонн',
      'fleet.tab.fura5t.meta': '24 м³ · до 5 т · цена договорная',
      'fleet.dispatch': 'Срочная подача 24/7',
      'fleet.specLength': 'Длина кузова',
      'fleet.specWidth': 'Ширина',
      'fleet.specHeight': 'Высота',
      'fleet.specVolume': 'Объём',
      'fleet.specPayload': 'Грузоподъёмность',
      'fleet.selectBtn': 'Подставить эту машину в заявку',
      'standards.title': 'Почему выбирают нас',
      'standards.subtitle': 'Большой штат сотрудников, многолетний опыт и сотни довольных заказчиков по всему Алматы.',
      'std.1.title': 'Большой штат и срочный выезд',
      'std.1.desc': 'Выделяем нужное количество опытных сотрудников под задачу любого масштаба. Работаем круглосуточно без выходных и оперативно выезжаем по звонку.',
      'std.2.title': 'Любая неквалифицированная работа',
      'std.2.desc': 'Помимо переездов, наши парни готовы выполнить любые подсобные задачи: перенос, уборка, погрузка, подъём стройматериалов и помощь на объекте.',
      'std.3.title': 'Грузчики по безналу и за наличные',
      'std.3.desc': 'Предоставляем грузчиков компаниям по безналичному расчёту с документами, а также принимаем наличные и Kaspi-перевод.',
      'std.4.title': 'Всегда на связи 24/7',
      'std.4.desc': 'Готовы проконсультировать вас по любому вопросу — подскажем, сколько человек и какая машина подойдут лучше всего.',
      'process.title': 'Как проходит выезд',
      'process.subtitle': 'От звонка до завершения работы — в четыре понятных шага.',
      'proc.1.title': 'Консультация и оценка',
      'proc.1.desc': 'Вы звоните, пишете в WhatsApp или оставляете подбор на сайте. Обсуждаем задачу, этажность и объём — сразу договариваемся о стоимости.',
      'proc.2.title': 'Подбор бригады',
      'proc.2.desc': 'Назначаем нужное количество человек и подходящий по кубатуре фургон с инструментами и ремнями.',
      'proc.3.title': 'Оперативный выезд',
      'proc.3.desc': 'Бригада приезжает точно ко времени или срочно выезжает в любой район Алматы 24/7.',
      'proc.4.title': 'Оплата после работы',
      'proc.4.desc': 'Вы принимаете выполненную работу и оплачиваете удобным способом: наличными, Kaspi или по безналу.',
      'faq.title': 'Частые вопросы',
      'faq.subtitle': 'Коротко о том, что обычно уточняют перед заказом.',
      'faq.1.q': 'Как формируется цена?',
      'faq.1.a': 'Цена договорная и зависит от объёма груза, этажности, наличия лифта, сложности работ и необходимости транспорта. Мы всегда называем стоимость заранее по телефону или по фото в WhatsApp.',
      'faq.2.q': 'Можно ли заказать грузчиков по безналичному расчёту?',
      'faq.2.a': 'Да, мы работаем как с частными заказчиками, так и с организациями по безналичному расчёту с оформлением закрывающих документов.',
      'faq.3.q': 'Берётесь ли вы за подъём стройматериалов и подсобные работы?',
      'faq.3.a': 'Да, поднимаем стройматериалы, оборудование и мебель на любой этаж, а также выполняем любую неквалифицированную работу на объектах, складах и участках.',
      'faq.4.q': 'Работаете ли вы ночью и в выходные?',
      'faq.4.a': 'Да, обслуживаем круглосуточно 24/7 без выходных и праздников. Возможен срочный выезд в любое время суток.',
      'cta.title': 'Всегда на связи — готовы проконсультировать по любому вопросу',
      'cta.subtitle': 'Звоните прямо сейчас: подберём бригаду, сориентируем по условиям и договоримся о честной цене. Мы рады помочь!',
      'footer.desc': 'Услуги грузчиков, переезды, подъём стройматериалов и любые подсобные работы в Алматы. Круглосуточно 24/7, цена договорная.',
      'footer.navTitle': 'Навигация',
      'footer.contactsTitle': 'Контакты',
      'footer.wa': 'WhatsApp-консультация',
      'footer.city': 'г. Алматы, круглосуточный выезд',
      'footer.copy': '© 2026 Бригада Алматы',
      'footer.pay': 'Наличный и безналичный расчёт · Цена договорная',
      'mobile.call': 'Позвонить',
      'dynamic.phoneError': 'Введите корректный номер телефона (минимум 10 цифр).',
      'dynamic.waGreeting': 'Здравствуйте! Нужна консультация и расчёт (цена договорная):'
    },
    kk: {
      'meta.title': 'Бригада — Алматыдағы жүк тиеушілер және көшіру қызметі 24/7',
      'brand.name': 'Бригада',
      'nav.builder': 'Бригада таңдау',
      'nav.services': 'Қызметтер',
      'nav.fleet': 'Автопарк',
      'nav.process': 'Жұмыс барысы',
      'nav.faq': 'Сұрақтар',
      'theme.toDark': 'Қараңғы',
      'theme.toLight': 'Жарық',
      'common.negotiable': 'Бағасы келісімді',
      'hero.location': 'Алматы · тәулік бойы қызмет көрсету және жедел шығу',
      'hero.title': 'Алматыда жүк тиеушілер қызметі 24/7 — көшіруден бастап кез келген қосалқы жұмысқа дейін',
      'hero.lead': 'Тәжірибелі қызметкерлердің үлкен штаты және сенімді автопарк. Тиеу-түсіру, құрылыс материалдарын көтеру, пәтер мен кеңсе көшіру, жиһаз жинау және кез келген біліктілігі жоқ жұмысты орындаймыз. Қолма-қол және қолма-қолсыз есеп айырысу бар.',
      'hero.ctaPrimary': 'Бригада таңдау',
      'hero.ctaWhatsapp': 'WhatsApp-қа жазу',
      'hero.fact1Label': 'Шығу уақыты',
      'hero.fact1Value': 'Жедел шығу 24/7',
      'hero.fact2Label': 'Құны',
      'hero.fact2Value': 'Бағасы келісімді',
      'hero.fact3Label': 'Төлем түрі',
      'hero.fact3Value': 'Қолма-қол, Kaspi, аударым',
      'builder.title': 'Тапсырмаға сай бригада таңдау',
      'builder.moversLabel': 'Қанша жүк тиеуші керек',
      'builder.hoursLabel': 'Шамамен уақыты',
      'builder.vehicleLabel': 'Көлік',
      'builder.extrasLabel': 'Қандай жұмыстар орындалады',
      'builder.summaryLabel': 'Жұмыс құны',
      'builder.summaryNote': 'Телефон арқылы немесе фото бойынша 2 минутта нақты бағасын айтамыз — делдалсыз және артық үстемесіз.',
      'builder.phoneLabel': 'Тапсырыс беру үшін телефон нөмірі',
      'builder.submitBtn': 'Бағасын білу',
      'builder.waBtn': 'Осы таңдауды WhatsApp-қа жіберу',
      'vehicle.none': 'Көліксіз',
      'vehicle.gazel3': 'Газель 3м',
      'vehicle.gazel4': 'Газель 4м',
      'vehicle.merc3t': '3 тонна',
      'extra.assembly': 'Жиһаз шеберлері (құрастыру / бөлшектеу)',
      'extra.packing': 'Қаптаушылар және заттарды қаптау',
      'extra.lift': 'Құрылыс материалдарын көтеру / қосалқы жұмыстар',
      'extra.rigging': 'Ауыр жабдық / такелаж',
      'services.title': 'Қызметтер мен жұмыс бағыттары',
      'services.subtitle': 'Делдалсыз тікелей жұмыс істейміз. Бағасы келісімді — тапсырма көлеміне қарай әділ бағалаймыз.',
      'services.colService': 'Қызмет',
      'services.colDetails': 'Не кіреді',
      'services.colPrice': 'Шарттары',
      'services.pickBtn': 'Өтінімге таңдау',
      'svc.loading.title': 'Тиеу, түсіру және қабатқа көтеру',
      'svc.loading.tag': 'Жедел шығу 24/7',
      'svc.loading.desc': 'Құрылыс материалдарын, жабдық пен жиһазды кез келген қабатқа көтеру, фура мен контейнерлерді түсіру.',
      'svc.moving.title': 'Пәтер және кеңсе көшіру',
      'svc.moving.tag': 'Толық қызмет',
      'svc.moving.desc': 'Көшіруді толық ұйымдастыру: шығару, тиеу, Алматы бойынша тасымалдау және жаңа орынға орналастыру.',
      'svc.furniture.title': 'Жиһазшылар мен қаптаушылар',
      'svc.furniture.tag': 'Өз құралдарымен',
      'svc.furniture.desc': 'Жиһазды кәсіби бөлшектеу және жинау, техника, айна мен нәзік заттарды ұқыпты қаптау.',
      'svc.cargo.title': 'Жүк тасымалдау және такелаж',
      'svc.cargo.tag': 'Кез келген тоннаж',
      'svc.cargo.desc': 'Газель және 3–5 тонналық фургондар беру, сейфтер, пианино, сауда және өндіріс жабдықтарын тасымалдау.',
      'svc.unskilled.title': 'Кез келген біліктілігі жоқ жұмыс',
      'svc.unskilled.tag': 'Нысанға жұмысшылар',
      'svc.unskilled.desc': 'Біздің жігіттер кез келген қосалқы жұмысты орындауға дайын: аумақты тазалау, қойма жинау, демонтаж, ауыр зат тасу.',
      'svc.debris.title': 'Қоқыс шығару',
      'svc.debris.tag': 'Тиеуімен бірге',
      'svc.debris.desc': 'Қаптарға жинау, қабаттан түсіру және құрылыс, тұрмыстық қоқыс пен ескі жиһазды шығару.',
      'fleet.title': 'Алматы бойынша меншікті автопарк',
      'fleet.subtitle': 'Жиһаз бекіткіштері бар таза фургондар. Көлікті бригадамен бірге береміз.',
      'fleet.tab.gazel3.name': 'Газель 3 м',
      'fleet.tab.gazel3.meta': '9 м³ · 1,5 т дейін · бағасы келісімді',
      'fleet.tab.gazel4.name': 'Газель 4 м (ұзартылған)',
      'fleet.tab.gazel4.meta': '16 м³ · 1,5 т дейін · бағасы келісімді',
      'fleet.tab.merc3t.name': 'Mercedes / Ивеко 3 тонна',
      'fleet.tab.merc3t.meta': '20 м³ · 3 т дейін · бағасы келісімді',
      'fleet.tab.fura5t.name': 'Фургон 5 тонна',
      'fleet.tab.fura5t.meta': '24 м³ · 5 т дейін · бағасы келісімді',
      'fleet.dispatch': 'Жедел беру 24/7',
      'fleet.specLength': 'Қорап ұзындығы',
      'fleet.specWidth': 'Ені',
      'fleet.specHeight': 'Биіктігі',
      'fleet.specVolume': 'Көлемі',
      'fleet.specPayload': 'Жүк көтергіштігі',
      'fleet.selectBtn': 'Бұл көлікті өтінімге қосу',
      'standards.title': 'Неге бізді таңдайды',
      'standards.subtitle': 'Үлкен штат, көпжылдық тәжірибе және Алматы бойынша жүздеген риза тапсырыс берушілер.',
      'std.1.title': 'Үлкен штат және жедел шығу',
      'std.1.desc': 'Кез келген көлемдегі тапсырмаға қажетті қызметкерлер санын бөлеміз. Демалыссыз тәулік бойы жұмыс істейміз.',
      'std.2.title': 'Кез келген қосалқы жұмыс',
      'std.2.desc': 'Көшіруден бөлек, жігіттеріміз кез келген біліктілігі жоқ жұмысты орындайды: тасу, жинау, тиеу, құрылыс материалын көтеру.',
      'std.3.title': 'Қолма-қолсыз және қолма-қол есеп',
      'std.3.desc': 'Компанияларға құжаттарымен қолма-қолсыз есеп айырысу арқылы қызмет көрсетеміз, сондай-ақ қолма-қол және Kaspi қабылдаймыз.',
      'std.4.title': 'Әрқашан байланыста 24/7',
      'std.4.desc': 'Кез келген сұрақ бойынша кеңес беруге дайынбыз — қанша адам мен қандай көлік тиімді екенін айтып береміз.',
      'process.title': 'Жұмыс қалай өтеді',
      'process.subtitle': 'Қоңырау шалғаннан жұмысты тапсырғанға дейін — төрт түсінікті қадам.',
      'proc.1.title': 'Кеңес беру және бағалау',
      'proc.1.desc': 'Қоңырау шаласыз, WhatsApp-қа жазасыз немесе сайтта таңдайсыз. Тапсырма мен көлемді талқылап, бағасын бірден келісеміз.',
      'proc.2.title': 'Бригаданы жасақтау',
      'proc.2.desc': 'Қажетті адамдар санын және құрал-жабдығы мен белдіктері бар сәйкес көлікті тағайындаймыз.',
      'proc.3.title': 'Жедел шығу',
      'proc.3.desc': 'Бригада белгіленген уақытта немесе шұғыл түрде Алматының кез келген ауданына 24/7 жетеді.',
      'proc.4.title': 'Жұмыстан кейін төлем',
      'proc.4.desc': 'Орындалған жұмысты қабылдап, өзіңізге ыңғайлы тәсілмен төлейсіз: қолма-қол, Kaspi немесе аударым арқылы.',
      'faq.title': 'Жиі қойылатын сұрақтар',
      'faq.subtitle': 'Тапсырыс берер алдында жиі нақтыланатын сұрақтар.',
      'faq.1.q': 'Баға қалай қалыптасады?',
      'faq.1.a': 'Бағасы келісімді және жүк көлеміне, қабат санына, лифт бар-жоғына, жұмыс күрделілігіне және көлік қажеттілігіне байланысты. Құнын телефон арқылы немесе фото бойынша алдын ала айтамыз.',
      'faq.2.q': 'Жүк тиеушілерді қолма-қолсыз есеппен шақыруға бола ма?',
      'faq.2.a': 'Иә, жеке тұлғалармен де, ұйымдармен де жабу құжаттарын рәсімдей отырып қолма-қолсыз есеп айырысу арқылы жұмыс істейміз.',
      'faq.3.q': 'Құрылыс материалдарын көтеру мен қосалқы жұмыстарды аласыздар ма?',
      'faq.3.a': 'Иә, құрылыс материалдарын, жабдық пен жиһазды кез келген қабатқа көтереміз, сондай-ақ нысандарда, қоймаларда кез келген қосалқы жұмысты орындаймыз.',
      'faq.4.q': 'Түнде және демалыс күндері жұмыс істейсіздер ме?',
      'faq.4.a': 'Иә, демалыссыз және мерекесіз тәулік бойы 24/7 қызмет көрсетеміз. Кез келген уақытта жедел шығу бар.',
      'cta.title': 'Әрқашан байланыстамыз — кез келген сұрақ бойынша кеңес береміз',
      'cta.subtitle': 'Қазір қоңырау шалыңыз: бригада таңдап, шарттарын түсіндіріп, әділ бағаға келісеміз. Көмектесуге қуаныштымыз!',
      'footer.desc': 'Алматыда жүк тиеушілер қызметі, көшіру, құрылыс материалдарын көтеру және кез келген қосалқы жұмыстар. Тәулік бойы 24/7, бағасы келісімді.',
      'footer.navTitle': 'Навигация',
      'footer.contactsTitle': 'Байланыс',
      'footer.wa': 'WhatsApp кеңес',
      'footer.city': 'Алматы қ., тәулік бойы шығу',
      'footer.copy': '© 2026 Бригада Алматы',
      'footer.pay': 'Қолма-қол және қолма-қолсыз есеп · Бағасы келісімді',
      'mobile.call': 'Қоңырау шалу',
      'dynamic.phoneError': 'Дұрыс телефон нөмірін енгізіңіз (кемінде 10 сан).',
      'dynamic.waGreeting': 'Сәлеметсіз бе! Кеңес пен есептеу керек еді (бағасы келісімді):'
    }
  };

  const FLEET_DATA = {
    gazel3: {
      calcKey: 'gazel3',
      length: '3,2 м',
      width: '1,9 м',
      height: '1,6 м',
      volume: '9 м³',
      payload: '1 500 кг',
      ru: {
        title: 'Газель 3 метра (стандарт)',
        bestFor: 'Подходит для перевозки 1-комнатной квартиры, дивана, холодильника или вывоза небольшого объёма вещей.'
      },
      kk: {
        title: 'Газель 3 метр (стандарт)',
        bestFor: '1 бөлмелі пәтерді, диван, тоңазытқышты тасымалдауға немесе шағын жүкті шығаруға ыңғайлы.'
      }
    },
    gazel4: {
      calcKey: 'gazel4',
      length: '4,2 м',
      width: '1,95 м',
      height: '2,0 м',
      volume: '16 м³',
      payload: '1 500 кг',
      ru: {
        title: 'Газель 4 метра (удлинённая)',
        bestFor: 'Оптимальна для 2-комнатной квартиры, офиса на 4–6 рабочих мест или длинномерной мебели.'
      },
      kk: {
        title: 'Газель 4 метр (ұзартылған)',
        bestFor: '2 бөлмелі пәтерге, 4–6 жұмыс орны бар кеңсеге немесе ұзын жиһаздарға оңтайлы.'
      }
    },
    merc3t: {
      calcKey: 'merc3t',
      length: '4,3 м',
      width: '2,2 м',
      height: '2,2 м',
      volume: '20 м³',
      payload: '3 000 кг',
      ru: {
        title: 'Mercedes / Ивеко 3 тонны',
        bestFor: 'Для переезда 3-комнатной квартиры, крупного офиса, паллетных грузов и коммерческого оборудования.'
      },
      kk: {
        title: 'Mercedes / Ивеко 3 тонна',
        bestFor: '3 бөлмелі пәтерді, үлкен кеңсені, паллеттік жүктерді және коммерциялық жабдықты көшіруге арналған.'
      }
    },
    fura5t: {
      calcKey: 'merc3t',
      length: '5,2 м',
      width: '2,3 м',
      height: '2,2 м',
      volume: '24 м³',
      payload: '5 000 кг',
      ru: {
        title: 'Фургон 5 тонн',
        bestFor: 'Межгород, крупные складские переезды, перевозка торгового оборудования и больших партий товара.'
      },
      kk: {
        title: 'Фургон 5 тонна',
        bestFor: 'Қалааралық тасымал, ірі қойма көшіру, сауда жабдықтары мен үлкен тауар партияларына арналған.'
      }
    }
  };

  const PRESETS = {
    movers: { movers: 2, hours: 2, vehicle: 'none', assembly: false, packing: false, lift: true, rigging: false },
    apartment: { movers: 3, hours: 3, vehicle: 'gazel4', assembly: true, packing: true, lift: false, rigging: false },
    assembly: { movers: 2, hours: 2, vehicle: 'none', assembly: true, packing: true, lift: false, rigging: false },
    rigging: { movers: 4, hours: 2, vehicle: 'gazel3', assembly: false, packing: false, lift: false, rigging: true },
    unskilled: { movers: 2, hours: 4, vehicle: 'none', assembly: false, packing: false, lift: true, rigging: false },
    debris: { movers: 2, hours: 2, vehicle: 'gazel3', assembly: false, packing: false, lift: true, rigging: false }
  };

  let currentLang = localStorage.getItem('lang') === 'kk' ? 'kk' : 'ru';
  let currentTheme = localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
  let currentFleetKey = 'gazel3';

  const moversRange = document.getElementById('moversRange');
  const hoursRange = document.getElementById('hoursRange');
  const moversValue = document.getElementById('moversValue');
  const hoursValue = document.getElementById('hoursValue');
  const optAssembly = document.getElementById('optAssembly');
  const optPacking = document.getElementById('optPacking');
  const optLift = document.getElementById('optLift');
  const optRigging = document.getElementById('optRigging');
  const breakdownEl = document.getElementById('summaryBreakdown');
  const waBuilderLink = document.getElementById('waBuilderLink');
  const calcForm = document.getElementById('calcForm');
  const phoneInput = document.getElementById('phoneInput');
  const bookingStatus = document.getElementById('bookingStatus');

  const fleetTabs = document.querySelectorAll('.fleet-tab');
  const fleetTitle = document.getElementById('fleetTitle');
  const fleetBestFor = document.getElementById('fleetBestFor');
  const specLength = document.getElementById('specLength');
  const specWidth = document.getElementById('specWidth');
  const specHeight = document.getElementById('specHeight');
  const specVolume = document.getElementById('specVolume');
  const specPayload = document.getElementById('specPayload');
  const fleetSelectBtn = document.getElementById('fleetSelectBtn');

  const pluralizeRu = (n, one, few, many) => {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} ${one}`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`;
    return `${n} ${many}`;
  };

  const formatMovers = (n) => {
    if (currentLang === 'kk') return `${n} жүк тиеуші`;
    return pluralizeRu(n, 'человек', 'человека', 'человек');
  };

  const formatMoversShort = (n) => {
    if (currentLang === 'kk') return `${n} жүк тиеуші`;
    return pluralizeRu(n, 'грузчик', 'грузчика', 'грузчиков');
  };

  const formatHours = (h) => {
    if (currentLang === 'kk') return `${h} сағат`;
    return pluralizeRu(h, 'час', 'часа', 'часов');
  };

  const getSelectedVehicle = () => {
    const checked = document.querySelector('input[name="vehicle"]:checked');
    return checked ? checked.value : 'none';
  };

  const updateRequestSummary = () => {
    const movers = Number(moversRange.value);
    const hours = Number(hoursRange.value);
    const vehicleKey = getSelectedVehicle();
    const dict = TRANSLATIONS[currentLang];

    moversValue.textContent = formatMovers(movers);
    hoursValue.textContent = formatHours(hours);

    const vehicleLabel = dict[`vehicle.${vehicleKey}`] || dict['vehicle.none'];
    const parts = [
      formatMoversShort(movers),
      currentLang === 'kk' ? `~${hours} сағ` : `~${hours} ч`,
      vehicleLabel.toLowerCase()
    ];

    const extras = [];
    if (optAssembly.checked) extras.push(dict['extra.assembly']);
    if (optPacking.checked) extras.push(dict['extra.packing']);
    if (optLift.checked) extras.push(dict['extra.lift']);
    if (optRigging.checked) extras.push(dict['extra.rigging']);

    const summaryText = extras.length > 0 ? `${parts.join(' · ')} · ${extras.join(', ')}` : parts.join(' · ');
    breakdownEl.textContent = summaryText;

    const waText = `${dict['dynamic.waGreeting']} ${summaryText}`;
    waBuilderLink.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(waText)}`;
  };

  const renderFleet = (key) => {
    const data = FLEET_DATA[key];
    if (!data) return;
    currentFleetKey = key;
    const localized = data[currentLang];

    fleetTitle.textContent = localized.title;
    fleetBestFor.textContent = localized.bestFor;
    specLength.textContent = data.length;
    specWidth.textContent = data.width;
    specHeight.textContent = data.height;
    specVolume.textContent = data.volume;
    specPayload.textContent = data.payload;

    fleetTabs.forEach((tab) => {
      const active = tab.dataset.fleet === key;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
  };

  const applyTheme = (theme) => {
    currentTheme = theme === 'dark' ? 'dark' : 'light';
    if (currentTheme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem('theme', currentTheme);

    const labelKey = currentTheme === 'dark' ? 'theme.toLight' : 'theme.toDark';
    const label = TRANSLATIONS[currentLang][labelKey];
    document.querySelectorAll('.theme-toggle').forEach((btn) => {
      btn.textContent = label;
      btn.setAttribute('aria-pressed', String(currentTheme === 'dark'));
    });
  };

  const applyLanguage = (lang) => {
    currentLang = lang === 'kk' ? 'kk' : 'ru';
    localStorage.setItem('lang', currentLang);
    document.documentElement.lang = currentLang;

    const dict = TRANSLATIONS[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-lang]').forEach((btn) => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    applyTheme(currentTheme);
    renderFleet(currentFleetKey);
    updateRequestSummary();
    bookingStatus.textContent = '';
    bookingStatus.classList.remove('is-error');
  };

  [moversRange, hoursRange, optAssembly, optPacking, optLift, optRigging].forEach((el) => {
    el.addEventListener('input', updateRequestSummary);
    el.addEventListener('change', updateRequestSummary);
  });

  document.querySelectorAll('input[name="vehicle"]').forEach((radio) => {
    radio.addEventListener('change', updateRequestSummary);
  });

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = PRESETS[btn.dataset.preset];
      if (!preset) return;
      moversRange.value = String(preset.movers);
      hoursRange.value = String(preset.hours);
      const radio = document.querySelector(`input[name="vehicle"][value="${preset.vehicle}"]`);
      if (radio) radio.checked = true;
      optAssembly.checked = preset.assembly;
      optPacking.checked = preset.packing;
      optLift.checked = preset.lift;
      optRigging.checked = preset.rigging;
      updateRequestSummary();
      document.getElementById('calculator').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  fleetTabs.forEach((tab) => {
    tab.addEventListener('click', () => renderFleet(tab.dataset.fleet));
  });

  fleetSelectBtn.addEventListener('click', () => {
    const data = FLEET_DATA[currentFleetKey];
    if (!data) return;
    const radio = document.querySelector(`input[name="vehicle"][value="${data.calcKey}"]`);
    if (radio) radio.checked = true;
    updateRequestSummary();
    document.getElementById('calculator').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  document.querySelectorAll('.theme-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
  });

  calcForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const digits = phoneInput.value.replace(/\D/g, '');
    if (digits.length < 10) {
      bookingStatus.textContent = TRANSLATIONS[currentLang]['dynamic.phoneError'];
      bookingStatus.classList.add('is-error');
      phoneInput.focus();
      return;
    }

    bookingStatus.classList.remove('is-error');
    const summary = breakdownEl.textContent;
    const enteredPhone = phoneInput.value;
    bookingStatus.textContent = currentLang === 'kk'
      ? `Өтінім қабылданды (${summary}). ${enteredPhone} нөміріне 2 минут ішінде хабарласып, бағасын келісеміз.`
      : `Заявка принята (${summary}). Перезвоним на ${enteredPhone} в течение 2 минут и согласуем стоимость.`;
    phoneInput.value = '';
  });

  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      navToggle.setAttribute('aria-expanded', String(!isOpen));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  applyLanguage(currentLang);
})();
