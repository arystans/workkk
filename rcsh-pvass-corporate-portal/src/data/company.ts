import { KpiMetric, CertificateSlot } from '@/types/portal';

export const KPI_METRICS: KpiMetric[] = [
  {
    id: 'branches',
    value: {
      ru: '11 филиалов',
      kk: '11 филиал',
      en: '11 Branches',
    },
    label: {
      ru: '80 точек дислокации по РК',
      kk: 'ҚР бойынша 80 орналасу нүктесі',
      en: '80 Deployment Stations Across KZ',
    },
    sublabel: {
      ru: 'Оперативное присутствие в ключевых регионах',
      kk: 'Негізгі өңірлерде жедел орналасу',
      en: 'Rapid coverage across industrial regions',
    },
    needsVerification: false,
  },
  {
    id: 'personnel',
    value: {
      ru: '3 811 чел.',
      kk: '3 811 маман',
      en: '3,811 Staff',
    },
    label: {
      ru: 'Высококвалифицированных специалистов',
      kk: 'Жоғары білікті мамандар',
      en: 'Certified Rescue & Technical Specialists',
    },
    sublabel: {
      ru: 'Спасатели I–III класса, инженеры, медики, химики',
      kk: 'I–III сыныпты құтқарушылар, инженерлер, медиктер',
      en: 'Class I–III rescuers, engineers, medics, lab analysts',
    },
    needsVerification: false,
  },
  {
    id: 'facilities',
    value: {
      ru: '400+ ОПО',
      kk: '400+ ҚӨО',
      en: '400+ Facilities',
    },
    label: {
      ru: 'Опасных объектов под контролем',
      kk: 'Бақылаудағы қауіпті объектілер',
      en: 'Hazardous Facilities Under Protection',
    },
    sublabel: {
      ru: '50 689+ профилактических обследований в год',
      kk: 'Жылына 50 689+ профилактикалық тексеру',
      en: '50,689+ preventive safety audits annually',
    },
    needsVerification: false,
  },
  {
    id: 'fleet',
    value: {
      ru: '643 ед.',
      kk: '643 бірлік',
      en: '643 Vehicles',
    },
    label: {
      ru: 'Специализированного транспорта',
      kk: 'Мамандандырылған көлік бірлігі',
      en: 'Specialized Emergency Vehicles',
    },
    sublabel: {
      ru: 'А также 7 000 единиц спасательного оборудования',
      kk: 'Сондай-ақ 7 000 құтқару жабдығы бірлігі',
      en: 'Plus 7,000 units of specialized rescue equipment',
    },
    needsVerification: false,
  },
];

export const CERTIFICATE_SLOTS: CertificateSlot[] = [
  {
    id: 'attestation-emergency',
    code: 'АТТЕСТАТ АСС РК',
    title: {
      ru: 'Аттестат на право проведения аварийно-спасательных работ',
      kk: 'Авариялық-құтқару жұмыстарын жүргізу құқығына арналған аттестат',
      en: 'State Attestation for Emergency Rescue Operations',
    },
    issuer: {
      ru: 'Уполномоченный орган в сфере гражданской защиты Республики Казахстан',
      kk: 'Қазақстан Республикасының азаматтық қорғау саласындағы уәкілетті органы',
      en: 'Authorized Civil Protection Body of the Republic of Kazakhstan',
    },
    statusNote: {
      ru: '[Требуется загрузка скан-копии и регистрационного номера из раздела «Сертификаты» centrspas.kz]',
      kk: '[centrspas.kz «Сертификаттар» бөлімінен сканерленген көшірме мен тіркеу нөмірін жүктеу қажет]',
      en: '[Upload official scan and registration number from centrspas.kz Certificates archive]',
    },
  },
  {
    id: 'iso-9001',
    code: 'СТ РК ISO / ОХРАНА ТРУДА',
    title: {
      ru: 'Сертификаты системы менеджмента качества и охраны труда',
      kk: 'Сапа менеджменті және еңбекті қорғау жүйесінің сертификаттары',
      en: 'Quality & Occupational Health & Safety Management Certificates',
    },
    issuer: {
      ru: 'Аккредитованный орган по подтверждению соответствия',
      kk: 'Сәйкестікті растау жөніндегі аккредиттелген орган',
      en: 'Accredited Conformity Assessment Body',
    },
    statusNote: {
      ru: '[Требуется подтверждение номеров сертификатов и сроков действия от компании]',
      kk: '[Компаниядан сертификат нөмірлері мен қолданылу мерзімдерін растау қажет]',
      en: '[Confirm certificate numbers and validity dates with company]',
    },
  },
  {
    id: 'training-accreditation',
    code: 'УЧЕБНЫЕ ЦЕНТРЫ ФИЛИАЛОВ',
    title: {
      ru: 'Аттестаты на право подготовки и переподготовки специалистов в области промышленной безопасности',
      kk: 'Өнеркәсіптік қауіпсіздік саласында мамандарды даярлау және қайта даярлау құқығына арналған аттестаттар',
      en: 'Accreditations for Industrial Safety Personnel Training & Certification',
    },
    issuer: {
      ru: 'Уполномоченный орган в области промышленной безопасности РК',
      kk: 'ҚР өнеркәсіптік қауіпсіздік саласындағы уәкілетті органы',
      en: 'Authorized Industrial Safety Body of the Republic of Kazakhstan',
    },
    statusNote: {
      ru: '[Требуется загрузка официальных документов из реестра ТОО «РЦШ ПВАСС»]',
      kk: '[«КӘАҚҚ РОШ» ЖШС тізілімінен ресми құжаттарды жүктеу қажет]',
      en: '[Upload official documents from RCH PMERS LLP registry]',
    },
  },
];
