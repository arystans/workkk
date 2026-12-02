import { ClientPartnerSlot } from '@/types/portal';

export const CLIENTS_PARTNERS_DATA: ClientPartnerSlot[] = [
  {
    id: 'wwc-partner',
    category: 'partners',
    name: {
      ru: 'Wild Well Control',
      kk: 'Wild Well Control',
      en: 'Wild Well Control',
    },
    role: {
      ru: 'Международный технологический партнёр в области управления скважинами (Well Control)',
      kk: 'Ұңғымаларды басқару (Well Control) саласындағы халықаралық технологиялық серіктес',
      en: 'International Technology Partner in Well Control & Blowout Intervention',
    },
    isVerifiedOfficial: true,
    note: {
      ru: 'Сотрудничество в области подготовки специалистов и обмена экспертизой по ликвидации открытых фонтанов.',
      kk: 'Мамандарды даярлау және ашық бұрқақтарды жою бойынша сараптама алмасу саласындағы ынтымақтастық.',
      en: 'Cooperation in specialist training and technical exchange on blowout prevention and well control.',
    },
  },
  {
    id: 'slot-oilgas-1',
    category: 'oil-gas',
    name: {
      ru: '[Заказчик нефтегазового сектора №1]',
      kk: '[Мұнай-газ секторының тапсырыс берушісі №1]',
      en: '[Oil & Gas Sector Client #1]',
    },
    role: {
      ru: 'Противофонтанное и газоспасательное обслуживание месторождений',
      kk: 'Кен орындарына бұрқаққа қарсы және газдан құтқару қызмет көрсету',
      en: 'Well-control and gas-rescue field coverage',
    },
    isVerifiedOfficial: false,
    note: {
      ru: 'Слот для официального логотипа недропользователя (добавить после получения разрешения компании).',
      kk: 'Жер қойнауын пайдаланушының ресми логотипіне арналған орын (компания рұқсатын алғаннан кейін қосу).',
      en: 'Placeholder slot for official subsoil user logo (add after written authorization).',
    },
  },
  {
    id: 'slot-oilgas-2',
    category: 'oil-gas',
    name: {
      ru: '[Заказчик нефтегазового сектора №2]',
      kk: '[Мұнай-газ секторының тапсырыс берушісі №2]',
      en: '[Oil & Gas Sector Client #2]',
    },
    role: {
      ru: 'Противопожарная защита объектов переработки и транспортировки нефти и газа',
      kk: 'Мұнай мен газды өңдеу және тасымалдау объектілерін өртке қарсы қорғау',
      en: 'Fire protection for hydrocarbon processing and midstream assets',
    },
    isVerifiedOfficial: false,
    note: {
      ru: 'Слот для официального логотипа заказчика.',
      kk: 'Тапсырыс берушінің ресми логотипіне арналған орын.',
      en: 'Placeholder slot for official client logo.',
    },
  },
  {
    id: 'slot-mining-1',
    category: 'mining',
    name: {
      ru: '[Предприятие горно-металлургического комплекса №1]',
      kk: '[Тау-кен металлургия кешенінің кәсіпорны №1]',
      en: '[Mining & Metallurgy Enterprise #1]',
    },
    role: {
      ru: 'Военизированное горноспасательное обслуживание подземных и открытых горных работ',
      kk: 'Жерасты және ашық тау-кен жұмыстарына әскерилендірілген тау-кен құтқару қызметін көрсету',
      en: 'Militarized mine-rescue coverage for underground and open-pit mining',
    },
    isVerifiedOfficial: false,
    note: {
      ru: 'Слот для официального логотипа промышленного холдинга.',
      kk: 'Өнеркәсіптік холдингтің ресми логотипіне арналған орын.',
      en: 'Placeholder slot for official industrial holding logo.',
    },
  },
  {
    id: 'slot-energy-1',
    category: 'energy-chem',
    name: {
      ru: '[Предприятие энергетики / химической отрасли №1]',
      kk: '[Энергетика / химия саласының кәсіпорны №1]',
      en: '[Power / Chemical Industry Enterprise #1]',
    },
    role: {
      ru: 'Газоспасательное и противопожарное обслуживание опасных производственных объектов',
      kk: 'Қауіпті өндірістік объектілерге газдан құтқару және өртке қарсы қызмет көрсету',
      en: 'Gas-rescue and fire protection servicing of hazardous production units',
    },
    isVerifiedOfficial: false,
    note: {
      ru: 'Слот для официального логотипа заказчика.',
      kk: 'Тапсырыс берушінің ресми логотипіне арналған орын.',
      en: 'Placeholder slot for official client logo.',
    },
  },
];
