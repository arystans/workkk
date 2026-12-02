import { IndustryItem } from '@/types/portal';

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: 'oil-gas',
    iconName: 'Droplets',
    title: {
      ru: 'Нефтегазовая промышленность',
      kk: 'Мұнай-газ өнеркәсібі',
      en: 'Oil & Gas Industry',
    },
    summary: {
      ru: 'Комплексное противофонтанное, газоспасательное и противопожарное обеспечение буровых работ, добычи, подготовки и транспортировки углеводородов.',
      kk: 'Бұрғылау жұмыстарын, көмірсутектерді өндіруді, дайындауды және тасымалдауды кешенді бұрқаққа қарсы, газдан құтқару және өртке қарсы қамтамасыз ету.',
      en: 'Comprehensive well-control, gas-rescue, and fire protection coverage across drilling, production, processing, and midstream operations.',
    },
    hazards: {
      ru: [
        'Газонефтеводопроявления (ГНВП) и риск открытого фонтанирования скважин',
        'Высокое содержание сероводорода (H₂S) и меркаптанов на месторождениях Западного и Южного Казахстана',
        'Пожары и взрывы на установках комплексной подготовки газа (УКПГ), НПЗ и резервуарных парках',
      ],
      kk: [
        'Газ-мұнай-су көріністері (ГМСК) және ұңғымалардың ашық бұрқақтау қаупі',
        'Батыс және Оңтүстік Қазақстан кен орындарында күкіртсутек (H₂S) пен меркаптандардың жоғары мөлшері',
        'Газды кешенді дайындау қондырғыларында (ГКДҚ), МӨЗ және резервуарлық парктердегі өрттер мен жарылыстар',
      ],
      en: [
        'Well kicks and open blowout risks during drilling and workover operations',
        'Elevated hydrogen sulfide (H₂S) and mercaptan concentrations in Caspian and southern fields',
        'Fire and vapor-cloud explosion hazards at gas processing plants, refineries, and tank farms',
      ],
    },
    solutions: {
      ru: [
        'Круглосуточное дежурство противофонтанных и газоспасательных взводов на месторождениях',
        'Профилактический надзор за противовыбросовым оборудованием (ПВО)',
        'Применение международного опыта в области управления скважинами (Wild Well Control)',
      ],
      kk: [
        'Кен орындарында бұрқаққа қарсы және газдан құтқару взводтарының тәулік бойы кезекшілігі',
        'Атқылауға қарсы жабдыққа (АҚЖ) профилактикалық қадағалау',
        'Ұңғымаларды басқару саласындағы халықаралық тәжірибені (Wild Well Control) қолдану',
      ],
      en: [
        '24/7 on-field deployment of well-control and gas-rescue platoons',
        'Preventive inspection and certification of blowout preventer (BOP) stacks',
        'Application of international well-control methodologies (Wild Well Control)',
      ],
    },
  },
  {
    id: 'chemical',
    iconName: 'FlaskConical',
    title: {
      ru: 'Химическая и нефтехимическая промышленность',
      kk: 'Химия және мұнай-химия өнеркәсібі',
      en: 'Chemical & Petrochemical Industry',
    },
    summary: {
      ru: 'Защита предприятий по производству минеральных удобрений, полимеров, кислот, аммиака и технических газов.',
      kk: 'Минералды тыңайтқыштар, полимерлер, қышқылдар, аммиак және техникалық газдар өндіретін кәсіпорындарды қорғау.',
      en: 'Specialized hazmat and gas-rescue protection for fertilizer, polymer, acid, ammonia, and industrial gas plants.',
    },
    hazards: {
      ru: [
        'Утечки и разливы аварийно химически опасных веществ (аммиак, хлор, кислоты, щёлочи)',
        'Образование токсичных газовых облаков в закрытых цехах и на открытых эстакадах',
        'Термические и химические поражения персонала при разгерметизации аппаратов',
      ],
      kk: [
        'Авариялық химиялық қауіпті заттардың (аммиак, хлор, қышқылдар, сілтілер) ағуы және төгілуі',
        'Жабық цехтар мен ашық эстакадаларда улы газ бұлттарының пайда болуы',
        'Аппараттардың герметикалығы бұзылған кезде персоналдың термиялық және химиялық зақымдануы',
      ],
      en: [
        'Releases and spills of acutely toxic industrial chemicals (ammonia, chlorine, acids, alkalis)',
        'Toxic plume formation inside process buildings and open pipe racks',
        'Thermal and chemical exposure hazards during pressure-vessel containment loss',
      ],
    },
    solutions: {
      ru: [
        'Специализированные газоспасательные отряды с химически изолирующим снаряжением',
        'Непрерывный газоаналитический мониторинг и сопровождение газоопасных работ',
        'Локализация утечек пневматическими и механическими герметизирующими системами',
      ],
      kk: [
        'Химиялық оқшаулағыш жарақтары бар мамандандырылған газдан құтқару жасақтары',
        'Үздіксіз газ талдау мониторингі және газ қауіпті жұмыстарды сүйемелдеу',
        'Пневматикалық және механикалық герметизациялау жүйелерімен ағуларды оқшаулау',
      ],
      en: [
        'Dedicated gas-rescue detachments equipped with encapsulated chemical suits',
        'Continuous multi-gas monitoring and confined-space entry standby',
        'Rapid leak sealing using pneumatic bandages and mechanical clamps',
      ],
    },
  },
  {
    id: 'mining',
    iconName: 'Mountain',
    title: {
      ru: 'Горнорудная и металлургическая промышленность',
      kk: 'Тау-кен және металлургия өнеркәсібі',
      en: 'Mining & Metallurgical Industry',
    },
    summary: {
      ru: 'Горноспасательное обслуживание подземных рудников, карьеров, обогатительных фабрик и металлургических комбинатов.',
      kk: 'Жерасты кеніштеріне, карьерлерге, байыту фабрикалары мен металлургия комбинаттарына тау-кен құтқару қызметін көрсету.',
      en: 'Mine rescue and emergency response services for underground mines, open-pit quarries, concentrators, and smelters.',
    },
    hazards: {
      ru: [
        'Обрушения горных пород, затопления выработок и блокирование персонала под землёй',
        'Подземные пожары и выделение рудничных газов',
        'Аварии на хвостохранилищах, в плавильных цехах и на кислородно-компрессорных станциях',
      ],
      kk: [
        'Тау жыныстарының опырылуы, қазбаларды су басу және персоналдың жер астында бұғатталуы',
        'Жерасты өрттері және кеніш газдарының бөлінуі',
        'Қалдық қоймаларындағы, балқыту цехтарындағы және оттегі-компрессорлық станциялардағы авариялар',
      ],
      en: [
        'Rockfalls, underground flooding, and entrapment of miners',
        'Subsurface fires and accumulation of hazardous mine gases',
        'Incidents at tailings facilities, smelting shops, and oxygen-compressor plants',
      ],
    },
    solutions: {
      ru: [
        'Военизированные горноспасательные взводы с регенеративными респираторами длительного действия',
        'Профилактические депрессионные и газовые съёмки подземных выработок',
        'Обучение шахтёров применению самоспасателей и действиям при авариях',
      ],
      kk: [
        'Ұзақ әсер ететін регенеративті респираторлары бар әскерилендірілген тау-кен құтқару взводтары',
        'Жерасты қазбаларына профилактикалық депрессиялық және газ түсірілімдерін жүргізу',
        'Кеншілерді өзін-өзі құтқару құралдарын қолдануға және авария кезіндегі іс-қимылдарға оқыту',
      ],
      en: [
        'Militarized mine-rescue platoons equipped with 4-hour closed-circuit breathing apparatus',
        'Preventive ventilation pressure and gas surveys in underground workings',
        'Miner training on self-rescuers and underground evacuation protocols',
      ],
    },
  },
  {
    id: 'coal',
    iconName: 'Layers',
    title: {
      ru: 'Угольная промышленность',
      kk: 'Көмір өнеркәсібі',
      en: 'Coal Mining Industry',
    },
    summary: {
      ru: 'Специализированная противоаварийная защита угольных шахт и разрезов с повышенным риском метановыделения и эндогенных пожаров.',
      kk: 'Метан бөліну және эндогендік өрттер қаупі жоғары көмір шахталары мен разрездерін мамандандырылған аварияға қарсы қорғау.',
      en: 'Specialized emergency protection for underground coal mines and open-pit cuts prone to methane outbursts and spontaneous combustion.',
    },
    hazards: {
      ru: [
        'Внезапные выбросы угля и газа (метана), взрывы метановоздушной смеси и угольной пыли',
        'Эндогенные пожары вследствие самовозгорания угля',
        'Загазованность выработок оксидом углерода и недостаток кислорода',
      ],
      kk: [
        'Көмір мен газдың (метанның) кенеттен атқылауы, метан-ауа қоспасы мен көмір шаңының жарылыстары',
        'Көмірдің өздігінен жануы салдарынан болатын эндогендік өрттер',
        'Қазбалардың көміртек тотығымен газдануы және оттегінің жетіспеушілігі',
      ],
      en: [
        'Sudden coal and methane outbursts, methane-air and coal-dust explosions',
        'Endogenous fires caused by spontaneous coal combustion',
        'Carbon monoxide contamination and oxygen deficiency in mine workings',
      ],
    },
    solutions: {
      ru: [
        'Постоянный контроль рудничной атмосферы и изоляция пожарных участков',
        'Оперативное развёртывание горноспасательных отделений при срабатывании систем аэрогазового контроля',
        'Специализированное взрывозащищённое оснащение спасателей',
      ],
      kk: [
        'Кеніш атмосферасын тұрақты бақылау және өрт учаскелерін оқшаулау',
        'Аэрогаздық бақылау жүйелері іске қосылған кезде тау-кен құтқару бөлімшелерін жедел өрістету',
        'Құтқарушыларды мамандандырылған жарылыстан қорғалған жабдықтармен жарақтандыру',
      ],
      en: [
        'Continuous mine-atmosphere monitoring and fire-zone sealing operations',
        'Immediate deployment of mine-rescue squads upon aero-gas telemetry alarms',
        'Intrinsically safe, explosion-proof rescue instrumentation',
      ],
    },
  },
  {
    id: 'energy',
    iconName: 'Zap',
    title: {
      ru: 'Энергетика и промышленная инфраструктура',
      kk: 'Энергетика және өнеркәсіптік инфрақұрылым',
      en: 'Power Generation & Industrial Infrastructure',
    },
    summary: {
      ru: 'Противопожарное и аварийно-спасательное прикрытие ТЭЦ, ГРЭС, газотурбинных электростанций и магистральных сетей.',
      kk: 'ЖЭО, МАЭС, газ турбиналы электр станциялары мен магистральдық желілерді өртке қарсы және авариялық-құтқару қорғау.',
      en: 'Fire safety and emergency rescue coverage for thermal power plants, gas-turbine stations, and energy distribution hubs.',
    },
    hazards: {
      ru: [
        'Пожары в кабельных туннелях, трансформаторном хозяйстве и мазутных/газовых хозяйствах ТЭЦ',
        'Утечки водорода в системах охлаждения турбогенераторов и аммиака в системах химводоочистки',
        'Аварии на котлоагрегатах и трубопроводах высокого давления',
      ],
      kk: [
        'Кабельдік туннельдердегі, трансформаторлық шаруашылықтағы және ЖЭО мазут/газ шаруашылықтарындағы өрттер',
        'Турбогенераторларды салқындату жүйелерінде сутегінің және химиялық су тазарту жүйелерінде аммиактың ағуы',
        'Қазандық агрегаттар мен жоғары қысымды құбырлардағы авариялар',
      ],
      en: [
        'Fires in cable tunnels, high-voltage transformers, and fuel-oil/gas supply blocks',
        'Hydrogen leaks in turbine generator cooling systems and ammonia leaks in water-treatment units',
        'High-pressure boiler and steam-line failures',
      ],
    },
    solutions: {
      ru: [
        'Дежурство объектовых пожарно-спасательных расчётов на генерирующих мощностях (включая Аксускую электростанцию и др.)',
        'Отработка планов тушения электроустановок под напряжением и защиты критической инфраструктуры',
      ],
      kk: [
        'Генерациялаушы қуаттарда (Ақсу электр станциясын және т.б. қоса алғанда) объектілік өрт-құтқару есептоптарының кезекшілігі',
        'Кернеудегі электр қондырғыларын сөндіру және сыни инфрақұрылымды қорғау жоспарларын пысықтау',
      ],
      en: [
        'On-site fire-rescue units stationed at major power generation plants (including Aksu Power Plant)',
        'Specialized protocols for energized electrical firefighting and critical asset protection',
      ],
    },
  },
];
