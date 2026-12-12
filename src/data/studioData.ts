import heroImg from '../assets/images/hero_insight_studio_1796904108686.jpg';

export interface ServiceItem {
  id: string;
  name: string;
  price: number;
  category: 'individual' | 'combo';
  includes?: string[];
  code?: string;
}

export const STUDIO_LINKS = {
  whatsappBase: 'https://wa.me/557192251971',
  whatsappDisplay: '(71) 9225-1971',
  appBarber:
    'https://sites.appbarber.com.br/insightbarbeari-ot2w?service=1346896&utm_source=ig&utm_medium=social&utm_content=link_in_bio',
  instagram: 'https://www.instagram.com/studiooinsight/',
  instagramHandle: '@studiooinsight',
  googleMapsAndReviews: 'https://share.google/cLv0DM9u95NlEvCgV',
} as const;

export const STUDIO_IMAGES = {
  hero: heroImg,
  craft: '/src/assets/images/craft_precision_fade_1796904108667.jpg',
  ritual: '/src/assets/images/ritual_beard_skincare_1796904110606.jpg',
  atmosphere: '/src/assets/images/studio_atmosphere_tools_1796904109985.jpg',
} as const;

export const INDIVIDUAL_SERVICES: ServiceItem[] = [
  {id: 'barba', name: 'Barba', price: 30, category: 'individual'},
  {id: 'cabelo-e-barba', name: 'Cabelo e barba', price: 70, category: 'individual'},
  {id: 'corte', name: 'Corte', price: 40, category: 'individual'},
  {id: 'corte-infantil', name: 'Corte infantil (0 a 6 anos)', price: 50, category: 'individual'},
  {id: 'corte-tesoura', name: 'Corte tesoura', price: 50, category: 'individual'},
  {id: 'hidratacao', name: 'Hidratação', price: 25, category: 'individual'},
  {id: 'pezinho', name: 'Pezinho', price: 15, category: 'individual'},
  {id: 'pigmentacao', name: 'Pigmentação', price: 20, category: 'individual'},
  {id: 'platinado', name: 'Platinado', price: 150, category: 'individual'},
  {id: 'relaxamento', name: 'Relaxamento', price: 50, category: 'individual'},
];

export const COMBO_SERVICES: ServiceItem[] = [
  {
    id: 'combo-01',
    code: 'Combo 01',
    name: 'Corte + sobrancelha + remoção de cravos + hidratação',
    price: 80,
    category: 'combo',
    includes: ['Corte', 'Sobrancelha', 'Remoção de cravos', 'Hidratação'],
  },
  {
    id: 'combo-02',
    code: 'Combo 02',
    name: 'Corte + sobrancelha + remoção de cravos',
    price: 65,
    category: 'combo',
    includes: ['Corte', 'Sobrancelha', 'Remoção de cravos'],
  },
  {
    id: 'combo-03',
    code: 'Combo 03',
    name: 'Corte + barba + sobrancelha + remoção de cravos + hidratação',
    price: 105,
    category: 'combo',
    includes: ['Corte', 'Barba', 'Sobrancelha', 'Remoção de cravos', 'Hidratação'],
  },
  {
    id: 'combo-04',
    code: 'Combo 04',
    name: 'Corte + pigmentação + sobrancelha + remoção de cravos + hidratação',
    price: 95,
    category: 'combo',
    includes: ['Corte', 'Pigmentação', 'Sobrancelha', 'Remoção de cravos', 'Hidratação'],
  },
  {
    id: 'combo-05',
    code: 'Combo 05',
    name: 'Corte + barba + sobrancelha + remoção de cravos',
    price: 90,
    category: 'combo',
    includes: ['Corte', 'Barba', 'Sobrancelha', 'Remoção de cravos'],
  },
  {
    id: 'combo-06',
    code: 'Combo 06',
    name: 'Cabelo + sobrancelha',
    price: 55,
    category: 'combo',
    includes: ['Serviço de cabelo', 'Sobrancelha'],
  },
  {
    id: 'combo-07',
    code: 'Combo 07',
    name: 'Corte + remoção de cravos',
    price: 55,
    category: 'combo',
    includes: ['Corte', 'Remoção de cravos'],
  },
];

export const ALL_SERVICES: ServiceItem[] = [...INDIVIDUAL_SERVICES, ...COMBO_SERVICES];

const BRL_FORMATTER = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
});

export function formatBRL(value: number): string {
  return BRL_FORMATTER.format(value);
}
