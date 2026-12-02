import { ServiceItem } from '@/types/portal';

export const SERVICES_DATA: ServiceItem[] = [
  {
    slug: 'emergency-rescue',
    iconName: 'Siren',
    title: {
      ru: 'Аварийно-спасательные и горноспасательные работы',
      kk: 'Авариялық-құтқару және тау-кен құтқару жұмыстары',
      en: 'Emergency & Mine Rescue Operations',
    },
    shortDescription: {
      ru: 'Экстренное реагирование, поиск и спасение людей, локализация и ликвидация последствий техногенных аварий на ОПО и в подземных выработках.',
      kk: 'ҚӨО-дағы және жерасты қазбаларындағы техногендік авариялардың салдарын оқшаулау және жою, адамдарды іздеу және құтқару.',
      en: 'Rapid emergency mobilization, search and rescue of personnel, and containment of accidents at hazardous facilities and underground mines.',
    },
    fullDescription: {
      ru: 'Профессиональные военизированные аварийно-спасательные подразделения ТОО «РЦШ ПВАСС» несут круглосуточное дежурство на 80 точках дислокации для немедленного выезда при авариях, обрушениях, взрывах, а также привлекаются по линии ЧС для спасения населения.',
      kk: '«КӘАҚҚ РОШ» ЖШС кәсіби әскерилендірілген авариялық-құтқару бөлімшелері авариялар, опырылулар, жарылыстар кезінде дереу шығу үшін 80 орналасу нүктесінде тәулік бойы кезекшілік атқарады.',
      en: 'Professional militarized rescue units of RCH PMERS LLP maintain 24/7 duty across 80 deployment stations for immediate dispatch during industrial accidents, collapses, explosions, and civil emergencies.',
    },
    tasks: {
      ru: [
        'Разведка зоны чрезвычайной ситуации, поиск и эвакуация пострадавших из загазованных, задымлённых и разрушенных зон',
        'Оказание первой медицинской помощи в местах ликвидации аварии и транспортировка пострадавших',
        'Проведение горноспасательных работ в подземных выработках шахт и рудников, воздушно-депрессионная съёмка',
        'Деблокирование персонала с применением гидравлического, пневматического и искробезопасного инструмента',
        'Помощь населению по линии ЧС (ликвидация лесостепных пожаров, эвакуация из снежных заносов и зон подтопления)',
      ],
      kk: [
        'Төтенше жағдай аймағын барлау, газданған, түтіндеген және қираған аймақтардан зардап шеккендерді іздеу және эвакуациялау',
        'Аварияны жою орындарында алғашқы медициналық көмек көрсету және зардап шеккендерді тасымалдау',
        'Шахталар мен кеніштердің жерасты қазбаларында тау-кен құтқару жұмыстарын жүргізу, ауа-депрессиялық түсірілім',
        'Гидравликалық, пневматикалық және ұшқын қауіпсіз құралдарды қолдана отырып, персоналды бұғаттан босату',
        'ТЖ желісі бойынша халыққа көмек көрсету (орман-дала өрттерін жою, қар құрсауынан және су басу аймақтарынан эвакуациялау)',
      ],
      en: [
        'Emergency zone reconnaissance, search, and evacuation from gas-contaminated, smoke-filled, or collapsed structures',
        'On-scene emergency medical aid and safe casualty extraction',
        'Subsurface mine rescue in underground coal and ore mines, ventilation pressure surveys',
        'Extrication of trapped personnel using hydraulic, pneumatic, and non-sparking rescue tools',
        'Civil protection assistance (wildfire suppression, snowdrift and flood evacuations)',
      ],
    },
    equipment: {
      ru: [
        'Оперативно-спасательные автомобили повышенной проходимости (в составе 643 ед. спецтранспорта)',
        'Изолирующие дыхательные аппараты на сжатом воздухе и химически связанном кислороде',
        'Оборудование пыле-газоаналитических лабораторий и канатно-испытательных станций',
        'Гидравлический аварийно-спасательный инструмент и тепловизионные комплексы',
      ],
      kk: [
        'Жол талғамайтын жедел-құтқару автомобильдері (643 арнайы көлік құрамында)',
        'Сығылған ауамен және химиялық байланысқан оттегімен жұмыс істейтін оқшаулағыш тыныс алу аппараттары',
        'Шаң-газ талдау зертханалары мен арқан сынау станцияларының жабдықтары',
        'Гидравликалық авариялық-құтқару құралдары мен тепловизиялық кешендер',
      ],
      en: [
        'All-terrain rapid-response rescue vehicles (part of 643-unit specialized fleet)',
        'Self-contained breathing apparatus (SCBA) and closed-circuit oxygen rebreathers',
        'Dust/gas analytical laboratory instrumentation and mine-hoist rope testing stations',
        'Hydraulic extrication tools and thermal imaging cameras',
      ],
    },
    regulatoryBasis: {
      ru: 'Закон Республики Казахстан «О гражданской защите», Правила обслуживания опасных производственных объектов профессиональными аварийно-спасательными службами.',
      kk: 'Қазақстан Республикасының «Азаматтық қорғау туралы» Заңы, Қауіпті өндірістік объектілерге кәсіби авариялық-құтқару қызметтерінің қызмет көрсету қағидалары.',
      en: 'Law of the Republic of Kazakhstan "On Civil Protection" and national regulations governing professional emergency rescue servicing.',
    },
    targetIndustries: {
      ru: ['Горнорудная промышленность', 'Угольная промышленность', 'Нефтегазовый сектор', 'Энергетика'],
      kk: ['Тау-кен өнеркәсібі', 'Көмір өнеркәсібі', 'Мұнай-газ секторы', 'Энергетика'],
      en: ['Mining Industry', 'Coal Industry', 'Oil & Gas Sector', 'Power & Energy'],
    },
    imageUrl: '/images/media/service-rescue.svg',
  },
  {
    slug: 'well-control',
    iconName: 'ShieldAlert',
    title: {
      ru: 'Противофонтанные работы',
      kk: 'Бұрқаққа қарсы жұмыстар',
      en: 'Well Control & Blowout Prevention',
    },
    shortDescription: {
      ru: 'Предупреждение и ликвидация газонефтяных проявлений (ГНВП) и открытых нефтяных и газовых фонтанов на скважинах.',
      kk: 'Ұңғымалардағы газ-мұнай көріністерінің (ГМК) және ашық мұнай мен газ бұрқақтарының алдын алу және жою.',
      en: 'Prevention and elimination of gas/oil kicks and open hydrocarbon blowouts at drilling and production wells.',
    },
    fullDescription: {
      ru: 'Специализированные противофонтанные подразделения ТОО «РЦШ ПВАСС» выполняют профилактический контроль при бурении, освоении и капитальном ремонте скважин, а также сложные инженерно-технические операции по глушению и герметизации аварийных скважин, включая объекты с высоким содержанием сероводорода (H₂S).',
      kk: '«КӘАҚҚ РОШ» ЖШС мамандандырылған бұрқаққа қарсы бөлімшелері ұңғымаларды бұрғылау, игеру және күрделі жөндеу кезінде профилактикалық бақылауды, сондай-ақ күкіртсутек (H₂S) мөлшері жоғары объектілерді қоса алғанда, авариялық ұңғымаларды тұншықтыру және герметизациялау операцияларын орындайды.',
      en: 'Specialized well-control detachments of RCH PMERS LLP perform preventive inspections during drilling, completion, and workover operations, alongside complex well-capping and killing interventions—including high-pressure and sour gas (H₂S) wells.',
    },
    tasks: {
      ru: [
        'Профилактическое обследование буровых установок и скважин на предмет готовности противовыбросового оборудования (ПВО)',
        'Контроль соблюдения регламентов противофонтанной безопасности при бурении, испытании и капитальном ремонте скважин',
        'Ликвидация открытых нефтяных и газовых фонтанов, разборка завалов на устье и монтаж запорной арматуры',
        'Работы в непригодной для дыхания среде с высоким содержанием сероводорода и меркаптанов',
        'Согласование планов ликвидации аварий (ПЛА) на нефтегазодобывающих объектах',
      ],
      kk: [
        'Бұрғылау қондырғылары мен ұңғымаларды атқылауға қарсы жабдықтың (АҚЖ) дайындығы тұрғысынан профилактикалық тексеру',
        'Ұңғымаларды бұрғылау, сынау және күрделі жөндеу кезінде бұрқаққа қарсы қауіпсіздік регламенттерінің сақталуын бақылау',
        'Ашық мұнай және газ бұрқақтарын жою, сағадағы үйінділерді бөлшектеу және бекіту арматурасын монтаждау',
        'Күкіртсутек пен меркаптандар мөлшері жоғары тыныс алуға жарамсыз ортадағы жұмыстар',
        'Мұнай-газ өндіру объектілеріндегі аварияларды жою жоспарларын (АЖЖ) келісу',
      ],
      en: [
        'Preventive inspection of drilling rigs and wellheads for blowout preventer (BOP) readiness',
        'Compliance monitoring during drilling, well testing, and workover operations',
        'Open oil and gas blowout suppression, wellhead debris clearance, and capping stack installation',
        'Operations in IDLH environments with elevated hydrogen sulfide (H₂S) concentrations',
        'Review and alignment of Emergency Response Plans (ERP) for upstream oil & gas facilities',
      ],
    },
    equipment: {
      ru: [
        'Противофонтанные агрегаты, гидроабразивные резчики и специальный искробезопасный инструмент',
        'Теплоотражательные костюмы и системы водяного орошения для работы вблизи факела',
        'Передвижные станции контроля воздушной среды и газоанализаторы H₂S / CH₄',
        'Оборудование для наведения запорной арматуры на устье аварийной скважины',
      ],
      kk: [
        'Бұрқаққа қарсы агрегаттар, гидроабразивті кескіштер және арнайы ұшқын қауіпсіз құралдар',
        'Алау маңында жұмыс істеуге арналған жылу шағылыстыратын костюмдер мен су бүркігіш жүйелер',
        'Ауа ортасын бақылаудың жылжымалы станциялары және H₂S / CH₄ газ талдағыштары',
        'Авариялық ұңғыма сағасына бекіту арматурасын орнатуға арналған жабдықтар',
      ],
      en: [
        'Well-control intervention units, abrasive water-jet cutters, and non-sparking tooling',
        'Aluminized radiant-heat proximity suits and water-curtain cooling monitors',
        'Mobile atmospheric monitoring stations and H₂S / CH₄ telemetry detectors',
        'Wellhead capping and flange alignment systems',
      ],
    },
    regulatoryBasis: {
      ru: 'Правила обеспечения промышленной безопасности для опасных производственных объектов нефтяной и газовой отраслей Республики Казахстан.',
      kk: 'Қазақстан Республикасының мұнай және газ салаларының қауіпті өндірістік объектілері үшін өнеркәсіптік қауіпсіздікті қамтамасыз ету қағидалары.',
      en: 'Industrial Safety Rules for Hazardous Production Facilities in the Oil and Gas Industry of the Republic of Kazakhstan.',
    },
    targetIndustries: {
      ru: ['Нефтегазовая промышленность', 'Буровые и сервисные компании'],
      kk: ['Мұнай-газ өнеркәсібі', 'Бұрғылау және сервистік компаниялар'],
      en: ['Oil & Gas Industry', 'Drilling & Well Service Contractors'],
    },
    imageUrl: '/images/media/service-well-control.svg',
  },
  {
    slug: 'fire-safety',
    iconName: 'Flame',
    title: {
      ru: 'Пожарная безопасность',
      kk: 'Өрт қауіпсіздігі',
      en: 'Industrial Fire Safety',
    },
    shortDescription: {
      ru: 'Профилактика, тушение пожаров, обслуживание пожарной техники и перезарядка огнетушителей на промышленных объектах.',
      kk: 'Өнеркәсіптік объектілерде өрттің алдын алу, сөндіру, өрт техникасына қызмет көрсету және өрт сөндіргіштерді қайта зарядтау.',
      en: 'Fire prevention, suppression, fire-extinguisher recharging stations, and protection for refineries and industrial plants.',
    },
    fullDescription: {
      ru: 'Обеспечение противопожарной защиты объектов повышенной категории опасности, включая объекты добычи, переработки и хранения углеводородов, энергетические комплексы (электростанции) и химические производства.',
      kk: 'Көмірсутектерді өндіру, өңдеу және сақтау объектілерін, энергетикалық кешендерді (электр станцияларын) және химиялық өндірістерді қоса алғанда, қауіптілігі жоғары объектілерді өртке қарсы қорғау.',
      en: 'Dedicated industrial fire protection for high-hazard facilities, including hydrocarbon processing plants, tank farms, power generation stations, and chemical complexes.',
    },
    tasks: {
      ru: [
        'Круглосуточное дежурство пожарно-спасательных расчётов непосредственно на территории охраняемых объектов',
        'Пожарно-профилактический осмотр технологических установок, резервуарных парков и эстакад налива',
        'Тушение пожаров горючих жидкостей, сжиженных углеводородных газов и электроустановок под напряжением',
        'Техническое обслуживание, ремонт и перезарядка порошковых и углекислотных огнетушителей на собственных станциях',
        'Проведение общестанционных и объектовых противоаварийных тренировок с персоналом заказчика',
      ],
      kk: [
        'Күзетілетін объектілердің аумағында тікелей өрт-құтқару есептоптарының тәулік бойы кезекшілігі',
        'Технологиялық қондырғыларды, резервуарлық парктерді және құю эстакадаларын өрт-профилактикалық тексеру',
        'Жанғыш сұйықтықтардың, сұйытылған көмірсутекті газдардың және кернеудегі электр қондырғыларының өрттерін сөндіру',
        'Меншікті станцияларда ұнтақты және көмірқышқылды өрт сөндіргіштерге техникалық қызмет көрсету, жөндеу және қайта зарядтау',
        'Тапсырыс берушінің персоналымен жалпы станциялық және объектілік аварияға қарсы жаттығулар өткізу',
      ],
      en: [
        '24/7 on-site deployment of industrial fire-rescue crews at client facilities',
        'Preventive fire safety inspections of process units, tank farms, and loading racks',
        'Suppression of hydrocarbon pool fires, pressurized gas fires, and energized electrical installations',
        'Inspection, repair, and recharging of dry-powder and CO₂ fire extinguishers at dedicated service stations',
        'Plant-wide emergency and fire-tactical drills with client personnel',
      ],
    },
    equipment: {
      ru: [
        'Пожарные автоцистерны тяжёлого класса и автомобили пенного тушения',
        'Лафетные стволы высокой производительности и пеногенераторы',
        'Станции по перезарядке и ремонту огнетушителей',
      ],
      kk: [
        'Ауыр класты өрт сөндіру автоцистерналары және көбікпен сөндіру автомобильдері',
        'Өнімділігі жоғары лафетті оқпандар мен көбік генераторлары',
        'Өрт сөндіргіштерді қайта зарядтау және жөндеу станциялары',
      ],
      en: [
        'Heavy industrial fire pumpers and high-expansion foam tenders',
        'High-flow water/foam monitors and portable foam generators',
        'Certified fire-extinguisher recharging and maintenance workshops',
      ],
    },
    regulatoryBasis: {
      ru: 'Технический регламент «Общие требования к пожарной безопасности» Республики Казахстан.',
      kk: 'Қазақстан Республикасының «Өрт қауіпсіздігіне қойылатын жалпы талаптар» техникалық регламенті.',
      en: 'Technical Regulation "General Fire Safety Requirements" of the Republic of Kazakhstan.',
    },
    targetIndustries: {
      ru: ['Нефтегазовая промышленность', 'Химическая промышленность', 'Энергетика'],
      kk: ['Мұнай-газ өнеркәсібі', 'Химия өнеркәсібі', 'Энергетика'],
      en: ['Oil & Gas Industry', 'Chemical Industry', 'Power & Energy'],
    },
    imageUrl: '/images/media/service-fire.svg',
  },
  {
    slug: 'gas-rescue',
    iconName: 'Wind',
    title: {
      ru: 'Газоспасательные работы',
      kk: 'Газдан құтқару жұмыстары',
      en: 'Gas Rescue Operations',
    },
    shortDescription: {
      ru: 'Локализация выбросов аварийно химически опасных веществ (АХОВ), контроль загазованности и газоопасные работы.',
      kk: 'Авариялық химиялық қауіпті заттардың (АХҚЗ) шығарындыларын оқшаулау, газдануды бақылау және газ қауіпті жұмыстар.',
      en: 'Containment of toxic/flammable gas releases, atmospheric monitoring, and standby support for hazardous gas-entry operations.',
    },
    fullDescription: {
      ru: 'Газоспасательные формирования осуществляют непрерывный газоаналитический контроль, обеспечение безопасности при проведении газоопасных и огневых работ в замкнутых пространствах, а также ликвидацию утечек токсичных и взрывоопасных газов (включая хлор, аммиак, сероводород).',
      kk: 'Газдан құтқару құралымдары үздіксіз газ талдау бақылауын, тұйық кеңістіктерде газ қауіпті және отпен жүргізілетін жұмыстар кезінде қауіпсіздікті қамтамасыз етуді, сондай-ақ улы және жарылыс қауіпті газдардың (хлор, аммиак, күкіртсутек) ағуын жоюды жүзеге асырады.',
      en: 'Gas rescue squads provide continuous multi-gas monitoring, safety standby for confined-space and hot-work entries, and emergency containment of toxic or explosive gas leaks (chlorine, ammonia, hydrogen sulfide).',
    },
    tasks: {
      ru: [
        'Оперативная локализация и герметизация утечек сероводорода, аммиака, хлора, углеводородных газов',
        'Газоспасательное обеспечение при проведении ремонтных работ внутри резервуаров, аппаратов, колодцев и коллекторов',
        'Экспресс-анализ воздушной среды рабочей зоны и санитарно-защитной зоны',
        'Постановка водяных завес для осаждения токсичных облаков',
      ],
      kk: [
        'Күкіртсутек, аммиак, хлор, көмірсутекті газдардың ағуын жедел оқшаулау және герметизациялау',
        'Резервуарлар, аппараттар, құдықтар мен коллекторлар ішінде жөндеу жұмыстарын жүргізу кезінде газдан құтқарумен қамтамасыз ету',
        'Жұмыс аймағы мен санитариялық-қорғау аймағының ауа ортасына экспресс-талдау жүргізу',
        'Улы бұлттарды шөктіру үшін су перделерін қою',
      ],
      en: [
        'Rapid containment and sealing of hydrogen sulfide, ammonia, chlorine, and hydrocarbon leaks',
        'Gas-rescue standby during maintenance inside tanks, pressure vessels, pits, and manifolds',
        'Rapid atmospheric sampling in work zones and facility perimeters',
        'Deployment of water-fog curtains to scrub and disperse toxic vapor clouds',
      ],
    },
    equipment: {
      ru: [
        'Химически стойкие изолирующие костюмы газозащиты (КЗИ)',
        'Многокомпонентные газоанализаторы и хроматографические комплексы',
        'Пневматические бандажи и герметизирующие пластыри для трубопроводов и ёмкостей',
      ],
      kk: [
        'Химиялық төзімді оқшаулағыш газ қорғау костюмдері',
        'Көп компонентті газ талдағыштар және хроматографиялық кешендер',
        'Құбырлар мен ыдыстарға арналған пневматикалық бандаждар мен герметизациялаушы жапсырмалар',
      ],
      en: [
        'Gas-tight chemical protective suits (Level A/B)',
        'Multi-gas detectors and portable gas chromatography analyzers',
        'Pneumatic pipe-sealing bandages and leak-containment patches',
      ],
    },
    regulatoryBasis: {
      ru: 'Требования промышленной безопасности при ведении газоопасных работ на опасных производственных объектах РК.',
      kk: 'ҚР қауіпті өндірістік объектілерінде газ қауіпті жұмыстарды жүргізу кезіндегі өнеркәсіптік қауіпсіздік талаптары.',
      en: 'Industrial Safety Requirements for Hazardous Gas Operations at Industrial Facilities in the Republic of Kazakhstan.',
    },
    targetIndustries: {
      ru: ['Химическая промышленность', 'Нефтегазовая промышленность', 'Энергетика'],
      kk: ['Химия өнеркәсібі', 'Мұнай-газ өнеркәсібі', 'Энергетика'],
      en: ['Chemical Industry', 'Oil & Gas Industry', 'Power & Energy'],
    },
    imageUrl: '/images/media/service-gas.svg',
  },
  {
    slug: 'industrial-maintenance',
    iconName: 'Factory',
    title: {
      ru: 'Обслуживание промышленных объектов',
      kk: 'Өнеркәсіптік объектілерге қызмет көрсету',
      en: 'Industrial Facility Servicing',
    },
    shortDescription: {
      ru: 'Комплексное договорное аварийно-спасательное и профилактическое обслуживание более 400 опасных производственных объектов РК.',
      kk: 'ҚР 400-ден астам қауіпті өндірістік объектілеріне кешенді шарттық авариялық-құтқару және профилактикалық қызмет көрсету.',
      en: 'Comprehensive contractual emergency rescue and preventive coverage for over 400 hazardous production facilities across Kazakhstan.',
    },
    fullDescription: {
      ru: 'В соответствии с Законом РК «О гражданской защите» организации, эксплуатирующие опасные производственные объекты, обязаны обеспечивать их обслуживание профессиональными аварийно-спасательными службами. ТОО «РЦШ ПВАСС» обслуживает свыше 400 ОПО, проводя более 50 000 профилактических обследований ежегодно.',
      kk: 'ҚР «Азаматтық қорғау туралы» Заңына сәйкес қауіпті өндірістік объектілерді пайдаланатын ұйымдар оларға кәсіби авариялық-құтқару қызметтерінің қызмет көрсетуін қамтамасыз етуге міндетті. «КӘАҚҚ РОШ» ЖШС 400-ден астам ҚӨО-ға қызмет көрсетіп, жыл сайын 50 000-нан астам профилактикалық тексеру жүргізеді.',
      en: 'Under the Law of Kazakhstan "On Civil Protection", operators of hazardous production facilities must maintain contractual coverage by accredited professional emergency rescue services. RCH PMERS LLP covers over 400 hazardous facilities, executing more than 50,000 preventive inspections annually.',
    },
    tasks: {
      ru: [
        'Заключение договоров на профессиональное аварийно-спасательное обслуживание ОПО с дислокацией постов или оперативным прикрытием',
        'Регулярные профилактические обследования состояния промышленной безопасности на объектах заказчика',
        'Рассмотрение, согласование и практическая отработка планов ликвидации аварий (ПЛА)',
        'Дежурство спасательных постов при проведении работ повышенной опасности (огневые, газоопасные, буровые)',
      ],
      kk: [
        'Бекеттерді орналастыра отырып немесе жедел қорғаумен ҚӨО-ға кәсіби авариялық-құтқару қызмет көрсетуге шарттар жасасу',
        'Тапсырыс беруші объектілеріндегі өнеркәсіптік қауіпсіздік жай-күйіне тұрақты профилактикалық тексерулер жүргізу',
        'Аварияларды жою жоспарларын (АЖЖ) қарау, келісу және практикалық пысықтау',
        'Қауіптілігі жоғары жұмыстарды (отпен, газ қауіпті, бұрғылау) жүргізу кезінде құтқару бекеттерінің кезекшілігі',
      ],
      en: [
        'Statutory emergency rescue service contracts with on-site posts or regional rapid-response coverage',
        'Scheduled preventive safety audits across client industrial facilities',
        'Technical review, approval, and field validation of Emergency Response Plans (ERP)',
        'Dedicated standby rescue teams during high-risk operations (hot work, confined space, drilling)',
      ],
    },
    equipment: {
      ru: [
        'Мобильные посты газовой и противопожарной безопасности',
        'Комплекты средств индивидуальной защиты и первой помощи для дежурных смен',
      ],
      kk: [
        'Газ және өрт қауіпсіздігінің мобильді бекеттері',
        'Кезекші ауысымдарға арналған жеке қорғаныш құралдары мен алғашқы көмек жиынтықтары',
      ],
      en: [
        'Mobile gas-safety and fire-watch stations',
        'Personal protective equipment (PPE) and trauma kits for duty shifts',
      ],
    },
    regulatoryBasis: {
      ru: 'Статья 79 Закона Республики Казахстан «О гражданской защите».',
      kk: 'Қазақстан Республикасы «Азаматтық қорғау туралы» Заңының 79-бабы.',
      en: 'Article 79 of the Law of the Republic of Kazakhstan "On Civil Protection".',
    },
    targetIndustries: {
      ru: ['Все отрасли с опасными производственными объектами'],
      kk: ['Қауіпті өндірістік объектілері бар барлық салалар'],
      en: ['All Industries Operating Hazardous Production Facilities'],
    },
    imageUrl: '/images/media/service-maintenance.svg',
  },
  {
    slug: 'training',
    iconName: 'GraduationCap',
    title: {
      ru: 'Обучение и подготовка персонала',
      kk: 'Персоналды оқыту және даярлау',
      en: 'Personnel Training & Certification',
    },
    shortDescription: {
      ru: 'Учебные центры филиалов («Ак Берен» и др.): подготовка нештатных аварийно-спасательных формирований, пожарно-технический минимум.',
      kk: 'Филиалдардың оқу орталықтары («Ақ Берен» және т.б.): штаттан тыс авариялық-құтқару құралымдарын даярлау, өрт-техникалық минимум.',
      en: 'Branch training centers (including Ak Beren): corporate emergency brigade training, fire safety courses, and practical hazard drills.',
    },
    fullDescription: {
      ru: 'Специализированные учебные центры филиалов ТОО «РЦШ ПВАСС» (включая учебные центры Атырауского и Актюбинского филиалов «Ак Берен») проводят теоретическую и практическую подготовку инженерно-технических работников, производственного персонала и членов вспомогательных аварийно-спасательных команд (ВАСК / НАСФ).',
      kk: '«КӘАҚҚ РОШ» ЖШС филиалдарының мамандандырылған оқу орталықтары («Ақ Берен» Атырау және Ақтөбе филиалдарының оқу орталықтарын қоса алғанда) инженерлік-техникалық қызметкерлерді, өндірістік персоналды және қосалқы авариялық-құтқару командаларының мүшелерін теориялық және практикалық даярлауды жүргізеді.',
      en: 'Dedicated training centers across RCH PMERS LLP branches (including Atyrau and Aktobe "Ak Beren" training centers) deliver theoretical and hands-on instruction for plant engineers, operational personnel, and auxiliary emergency brigades.',
    },
    tasks: {
      ru: [
        'Подготовка и переподготовка членов нештатных аварийно-спасательных формирований (НАСФ / ВАСК) предприятий',
        'Обучение по программе пожарно-технического минимума и правилам промышленной безопасности',
        'Обучение безопасным методам работы в загазованной среде (H₂S) и применению СИЗОД',
        'Практические тренинги по противофонтанной безопасности и действиям при ГНВП',
      ],
      kk: [
        'Кәсіпорындардың штаттан тыс авариялық-құтқару құралымдарының (ШТАҚҚ / ҚАҚК) мүшелерін даярлау және қайта даярлау',
        'Өрт-техникалық минимум бағдарламасы және өнеркәсіптік қауіпсіздік қағидалары бойынша оқыту',
        'Газданған ортада (H₂S) жұмыс істеудің қауіпсіз әдістеріне және ЖҚҚ қолдануға оқыту',
        'Бұрқаққа қарсы қауіпсіздік және ГМК кезіндегі іс-қимылдар бойынша практикалық тренингтер',
      ],
      en: [
        'Initial and refresher training for corporate non-staff emergency response brigades',
        'Fire-technical minimum courses and national industrial safety certification',
        'Safe entry procedures for sour-gas (H₂S) atmospheres and SCBA usage',
        'Practical well-control and kick-response workshops',
      ],
    },
    equipment: {
      ru: [
        'Учебно-тренировочные полигоны, дымокамеры и тренажёры устья скважины',
        'Учебные классы с мультимедийными симуляторами и манекенами-тренажёрами',
      ],
      kk: [
        'Оқу-жаттығу полигондары, түтін камералары және ұңғыма сағасының тренажерлері',
        'Мультимедиялық симуляторлар мен манекен-тренажерлері бар оқу сыныптары',
      ],
      en: [
        'Tactical training grounds, smoke chambers, and wellhead simulators',
        'Classrooms equipped with interactive simulators and medical training manikins',
      ],
    },
    regulatoryBasis: {
      ru: 'Правила подготовки и переподготовки специалистов и работников опасных производственных объектов по вопросам промышленной безопасности РК.',
      kk: 'ҚР қауіпті өндірістік объектілерінің мамандары мен қызметкерлерін өнеркәсіптік қауіпсіздік мәселелері бойынша даярлау және қайта даярлау қағидалары.',
      en: 'Regulations on Industrial Safety Training and Retraining for Hazardous Facility Specialists in the Republic of Kazakhstan.',
    },
    targetIndustries: {
      ru: ['Нефтегазовая промышленность', 'Горнорудная и угольная промышленность', 'Химия и энергетика'],
      kk: ['Мұнай-газ өнеркәсібі', 'Тау-кен және көмір өнеркәсібі', 'Химия және энергетика'],
      en: ['Oil & Gas Industry', 'Mining & Coal Industry', 'Chemical & Power Sectors'],
    },
    imageUrl: '/images/media/service-training.svg',
  },
];
