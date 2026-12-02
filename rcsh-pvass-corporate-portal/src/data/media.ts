import { MediaItem } from '@/types/portal';

export const MEDIA_DATA: MediaItem[] = [
  {
    id: 'media-1',
    type: 'photo',
    category: 'well-control',
    title: {
      ru: 'Противофонтанный расчёт на устье скважины',
      kk: 'Ұңғыма сағасындағы бұрқаққа қарсы есептоп',
      en: 'Well-Control Intervention Crew at Wellhead',
    },
    caption: {
      ru: 'Отработка действий по герметизации устья и охлаждению металлоконструкций при ликвидации условного фонтана.',
      kk: 'Шартты бұрқақты жою кезінде сағаны герметизациялау және металл конструкцияларды салқындату іс-қимылдарын пысықтау.',
      en: 'Practicing wellhead capping and structural water-cooling during simulated blowout suppression.',
    },
    date: '2025-10-15',
    thumbnailUrl: '/images/media/service-well-control.svg',
    fullUrl: '/images/media/service-well-control.svg',
  },
  {
    id: 'media-2',
    type: 'photo',
    category: 'drills',
    title: {
      ru: 'Аварийно-спасательная разведка в изолирующих аппаратах',
      kk: 'Оқшаулағыш аппараттардағы авариялық-құтқару барлауы',
      en: 'Emergency Reconnaissance in Self-Contained Breathing Apparatus',
    },
    caption: {
      ru: 'Звено газодымозащитной службы при выполнении поисково-спасательных работ в непригодной для дыхания среде.',
      kk: 'Тыныс алуға жарамсыз ортада іздестіру-құтқару жұмыстарын орындау кезіндегі газ-түтіннен қорғау қызметінің буыны.',
      en: 'Rescue squad conducting search and extraction in an IDLH gas-contaminated environment.',
    },
    date: '2025-09-22',
    thumbnailUrl: '/images/media/service-rescue.svg',
    fullUrl: '/images/media/service-rescue.svg',
  },
  {
    id: 'media-3',
    type: 'photo',
    category: 'fleet',
    title: {
      ru: 'Специализированная пожарно-спасательная техника (парк 643 ед.)',
      kk: 'Мамандандырылған өрт-құтқару техникасы (643 бірлік паркі)',
      en: 'Specialized Industrial Fire & Rescue Fleet (643 Units)',
    },
    caption: {
      ru: 'Пожарные автоцистерны тяжёлого класса и мобильные комплексы пенного тушения на дежурстве.',
      kk: 'Кезекшіліктегі ауыр класты өрт сөндіру автоцистерналары мен көбікпен сөндірудің мобильді кешендері.',
      en: 'Heavy industrial fire pumpers and mobile foam suppression units on 24/7 standby.',
    },
    date: '2025-08-30',
    thumbnailUrl: '/images/media/service-fire.svg',
    fullUrl: '/images/media/service-fire.svg',
  },
  {
    id: 'media-4',
    type: 'photo',
    category: 'training',
    title: {
      ru: 'Газоаналитический контроль и подготовка персонала',
      kk: 'Газ талдау бақылауы және персоналды даярлау',
      en: 'Gas Telemetry Monitoring & Personnel Training',
    },
    caption: {
      ru: 'Практические занятия на учебно-тренировочном полигоне с применением современных газоанализаторов.',
      kk: 'Заманауи газ талдағыштарды қолдана отырып, оқу-жаттығу полигонындағы практикалық сабақтар.',
      en: 'Hands-on training ground exercises utilizing multi-gas analytical telemetry.',
    },
    date: '2025-08-14',
    thumbnailUrl: '/images/media/service-gas.svg',
    fullUrl: '/images/media/service-gas.svg',
  },
  {
    id: 'media-5',
    type: 'video',
    category: 'drills',
    title: {
      ru: '[Видео-слот] Комплексные тактические учения подразделений РЦШ ПВАСС',
      kk: '[Бейне-слот] КӘАҚҚ РОШ бөлімшелерінің кешенді тактикалық оқу-жаттығулары',
      en: '[Video Slot] Joint Tactical Field Exercises of RCH PMERS Units',
    },
    caption: {
      ru: 'Подключите официальный видеоролик из раздела «Все видео» портала centrspas.kz в src/data/media.ts.',
      kk: 'src/data/media.ts файлында centrspas.kz порталының «Барлық бейне» бөлімінен ресми бейнероликті қосыңыз.',
      en: 'Attach official MP4/YouTube video URL from centrspas.kz in src/data/media.ts.',
    },
    date: '2025-10-01',
    thumbnailUrl: '/images/media/service-training.svg',
    fullUrl: '/images/media/service-training.svg',
    duration: '03:45',
  },
];
