export type ColorwayId = 'white-blue' | 'white-orange' | 'white-black' | 'white-gray';
export type BagSize = '8L' | '12L' | '18L';
export type ProductCategory = 'tote' | 'selempang' | 'ransel' | 'briefcase';
export type AppRoute = 'showcase' | 'catalog' | 'about' | 'contact';

export interface StudioTheme {
  bgGradient: string;
  studioDeep: string;
  glassBg: string;
  glassStrongBg: string;
  glowOuter: string;
  glowInner: string;
  accentText: string;
  accentSoft: string;
  swatchHex: string;
  waveDot: string;
  waveHaloCenter: string;
  waveHaloOuter: string;
  waveCoreCenter: string;
  waveCoreOuter: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export interface ColorwayVariant {
  id: ColorwayId;
  name: string;
  headline: string;
  description: string;
  catalogSubtitle: string;
  tagline: string;
  storyHeadline: string;
  storyDesc: string;
  atelierImgSrc: string;
  atelierImgAlt: string;
  heroSrc: string;
  heroAlt: string;
  toteDesc: string;
  selempangSrc: string;
  selempangAlt: string;
  selempangTitle: string;
  selempangDesc: string;
  ranselSrc: string;
  ranselAlt: string;
  ranselDesc: string;
  briefcaseSrc: string;
  briefcaseAlt: string;
  briefcaseDesc: string;
  detailGallery: GalleryItem[];
  theme: StudioTheme;
}

const productAsset = (name: string): string =>
  `${import.meta.env.BASE_URL}assets/products/${name}.jpg`;

export const COLORWAY_VARIANTS: ColorwayVariant[] = [
  {
    id: 'white-blue',
    name: 'Putih & Biru',
    headline: 'Tampil Rapi Setiap Langkah',
    description:
      'Bukan sekadar tas harian biasa. Kanvas water-repellent dengan aksen tali biru royal ini menjaga barang bawaan tetap aman, ringan, dan tertata sepanjang hari.',
    catalogSubtitle:
      'Siluet minimalis berbahan kanvas water-repellent dan kulit biru royal, dirancang untuk mobilitas kerja maupun perjalanan singkat.',
    tagline: 'Ringkas, kokoh, dan siap menemani harimu',
    storyHeadline: 'Presisi Putih & Biru untuk Profesional',
    storyDesc:
      'Didirikan di Jakarta, TAS TNG memadukan ketangguhan kanvas Cordura 600D anti-air dengan detail kulit biru royal. Setiap jahitan dirancang agar perangkat kerja Anda terlindungi dengan estetika yang bersih dan berwibawa.',
    atelierImgSrc: productAsset('tas_atelier_craft'),
    atelierImgAlt: 'Detail pengerjaan kanvas putih dan kulit biru royal TAS TNG',
    heroSrc: productAsset('tas_white_blue'),
    heroAlt: 'Tas Kanvas Putih Minimalis dengan Tali Biru Royal',
    toteDesc: 'Kanvas anti-air dengan tali biru royal & slot laptop 14".',
    selempangSrc: productAsset('tas_royal_blue'),
    selempangAlt: 'Tas Selempang Biru Royal',
    selempangTitle: 'Selempang Biru Royal',
    selempangDesc: 'Ringkas dengan tali putih kontras untuk mobilitas cepat.',
    ranselSrc: productAsset('tas_backpack_white_blue'),
    ranselAlt: 'Tas Ransel Bisnis Putih & Biru',
    ranselDesc: 'Kapasitas 18L dengan bantalan punggung ergonomis & tali biru.',
    briefcaseSrc: productAsset('tas_briefcase_white_blue'),
    briefcaseAlt: 'Tas Kerja Briefcase Putih & Biru',
    briefcaseDesc: 'Siluet terstruktur untuk dokumen rapat & laptop 15 inci.',
    detailGallery: [
      {
        src: productAsset('tas_detail_interior'),
        alt: 'Isi dan kompartemen dalam tas Biru Royal',
        caption: 'Isi & Kompartemen',
      },
      {
        src: productAsset('tas_detail_laptop_slot'),
        alt: 'Slot laptop 14 inci berbantalan Biru Royal',
        caption: 'Slot Laptop 14"',
      },
      {
        src: productAsset('tas_detail_stitching'),
        alt: 'Detail jahitan bartack dan ritsleting YKK Biru Royal',
        caption: 'Jahitan & YKK',
      },
      {
        src: productAsset('tas_detail_waterproof'),
        alt: 'Tekstur kanvas anti-air Cordura 600D Biru Royal',
        caption: 'Anti-Air 600D',
      },
      {
        src: productAsset('tas_detail_lifestyle'),
        alt: 'Tas Biru Royal bersama perlengkapan harian',
        caption: 'Gaya Harian',
      },
    ],
    theme: {
      bgGradient: 'linear-gradient(135deg, #001B63 0%, #002682 48%, #0039B5 100%)',
      studioDeep: '#002682',
      glassBg: 'rgba(0, 38, 130, 0.58)',
      glassStrongBg: 'rgba(0, 27, 99, 0.84)',
      glowOuter: 'rgba(33, 81, 218, 0.35)',
      glowInner: 'rgba(202, 211, 255, 0.20)',
      accentText: '#0037B0',
      accentSoft: '#CAD3FF',
      swatchHex: '#0037B0',
      waveDot: '147, 197, 253',
      waveHaloCenter: '56, 189, 248',
      waveHaloOuter: '96, 165, 250',
      waveCoreCenter: '186, 230, 253',
      waveCoreOuter: '147, 197, 253',
    },
  },
  {
    id: 'white-orange',
    name: 'Orange & Putih',
    headline: 'Tampil Rapi Setiap Langkah',
    description:
      'Bukan sekadar tas harian biasa. Kanvas water-repellent dengan aksen tali oranye hangat ini menjaga barang bawaan tetap aman, ringan, dan tertata sepanjang hari.',
    catalogSubtitle:
      'Siluet minimalis berbahan kanvas water-repellent dan aksen oranye hangat, dirancang untuk mobilitas kerja maupun perjalanan singkat.',
    tagline: 'Ringkas, kokoh, dan siap menemani harimu',
    storyHeadline: 'Presisi Putih & Orange untuk Profesional',
    storyDesc:
      'Didirikan di Jakarta, TAS TNG memadukan ketangguhan kanvas Cordura 600D anti-air dengan aksen oranye hangat. Setiap jahitan dirancang agar perangkat kerja Anda terlindungi dengan estetika yang bersih dan berkarakter.',
    atelierImgSrc: productAsset('tas_detail_orange_stitching'),
    atelierImgAlt: 'Detail jahitan bartack kanvas putih dan aksen oranye TAS TNG',
    heroSrc: productAsset('tas_white_orange'),
    heroAlt: 'Tas Kanvas Putih Minimalis dengan Tali Orange',
    toteDesc: 'Kanvas anti-air dengan tali oranye hangat & slot laptop 14".',
    selempangSrc: productAsset('tas_selempang_orange'),
    selempangAlt: 'Tas Selempang Orange',
    selempangTitle: 'Selempang Orange',
    selempangDesc: 'Ringkas dengan tali putih kontras untuk mobilitas cepat.',
    ranselSrc: productAsset('tas_backpack_white_orange'),
    ranselAlt: 'Tas Ransel Bisnis Putih & Orange',
    ranselDesc: 'Kapasitas 18L dengan bantalan punggung ergonomis & tali oranye.',
    briefcaseSrc: productAsset('tas_briefcase_white_orange'),
    briefcaseAlt: 'Tas Kerja Briefcase Putih & Orange',
    briefcaseDesc: 'Siluet terstruktur dengan aksen kulit oranye & slot laptop 15 inci.',
    detailGallery: [
      {
        src: productAsset('tas_detail_orange_interior'),
        alt: 'Isi dan kompartemen dalam tas Orange',
        caption: 'Isi & Kompartemen',
      },
      {
        src: productAsset('tas_detail_orange_laptop'),
        alt: 'Slot laptop 14 inci berbantalan Orange',
        caption: 'Slot Laptop 14"',
      },
      {
        src: productAsset('tas_detail_orange_stitching'),
        alt: 'Detail jahitan bartack dan ritsleting YKK Orange',
        caption: 'Jahitan & YKK',
      },
      {
        src: productAsset('tas_detail_orange_waterproof'),
        alt: 'Tekstur kanvas anti-air Cordura 600D Orange',
        caption: 'Anti-Air 600D',
      },
      {
        src: productAsset('tas_detail_orange_lifestyle'),
        alt: 'Tas Orange bersama perlengkapan harian',
        caption: 'Gaya Harian',
      },
    ],
    theme: {
      bgGradient: 'linear-gradient(135deg, #431407 0%, #7C2D12 48%, #C2410C 100%)',
      studioDeep: '#7C2D12',
      glassBg: 'rgba(92, 28, 10, 0.62)',
      glassStrongBg: 'rgba(67, 20, 7, 0.86)',
      glowOuter: 'rgba(234, 88, 12, 0.38)',
      glowInner: 'rgba(254, 215, 170, 0.22)',
      accentText: '#9A3412',
      accentSoft: '#FED7AA',
      swatchHex: '#C2410C',
      waveDot: '253, 186, 116',
      waveHaloCenter: '251, 146, 60',
      waveHaloOuter: '249, 115, 22',
      waveCoreCenter: '254, 215, 170',
      waveCoreOuter: '253, 186, 116',
    },
  },
  {
    id: 'white-black',
    name: 'Hitam & Putih',
    headline: 'Tampil Rapi Setiap Langkah',
    description:
      'Bukan sekadar tas harian biasa. Kanvas water-repellent dengan aksen tali hitam obsidian ini menjaga barang bawaan tetap aman, ringan, dan tertata sepanjang hari.',
    catalogSubtitle:
      'Siluet minimalis berbahan kanvas water-repellent dan kulit hitam obsidian, dirancang untuk mobilitas kerja maupun perjalanan singkat.',
    tagline: 'Ringkas, kokoh, dan siap menemani harimu',
    storyHeadline: 'Presisi Putih & Hitam untuk Profesional',
    storyDesc:
      'Didirikan di Jakarta, TAS TNG memadukan ketangguhan kanvas Cordura 600D anti-air dengan detail kulit hitam obsidian. Setiap jahitan dirancang agar perangkat kerja Anda terlindungi dengan estetika monokrom yang tegas.',
    atelierImgSrc: productAsset('tas_detail_black_stitching'),
    atelierImgAlt: 'Detail jahitan bartack kanvas putih dan aksen hitam TAS TNG',
    heroSrc: productAsset('tas_white_black'),
    heroAlt: 'Tas Kanvas Putih Minimalis dengan Tali Hitam',
    toteDesc: 'Kanvas anti-air dengan tali hitam obsidian & slot laptop 14".',
    selempangSrc: productAsset('tas_selempang_black'),
    selempangAlt: 'Tas Selempang Hitam',
    selempangTitle: 'Selempang Hitam',
    selempangDesc: 'Ringkas dengan tali putih kontras untuk mobilitas cepat.',
    ranselSrc: productAsset('tas_backpack_white_black'),
    ranselAlt: 'Tas Ransel Bisnis Putih & Hitam',
    ranselDesc: 'Kapasitas 18L dengan bantalan punggung ergonomis & tali hitam.',
    briefcaseSrc: productAsset('tas_briefcase_white_black'),
    briefcaseAlt: 'Tas Kerja Briefcase Putih & Hitam',
    briefcaseDesc: 'Siluet terstruktur dengan aksen kulit hitam & slot laptop 15 inci.',
    detailGallery: [
      {
        src: productAsset('tas_detail_black_interior'),
        alt: 'Isi dan kompartemen dalam tas Hitam',
        caption: 'Isi & Kompartemen',
      },
      {
        src: productAsset('tas_detail_black_laptop'),
        alt: 'Slot laptop 14 inci berbantalan Hitam',
        caption: 'Slot Laptop 14"',
      },
      {
        src: productAsset('tas_detail_black_stitching'),
        alt: 'Detail jahitan bartack dan ritsleting YKK Hitam',
        caption: 'Jahitan & YKK',
      },
      {
        src: productAsset('tas_detail_black_waterproof'),
        alt: 'Tekstur kanvas anti-air Cordura 600D Hitam',
        caption: 'Anti-Air 600D',
      },
      {
        src: productAsset('tas_detail_black_lifestyle'),
        alt: 'Tas Hitam bersama perlengkapan harian',
        caption: 'Gaya Harian',
      },
    ],
    theme: {
      bgGradient: 'linear-gradient(135deg, #09090B 0%, #18181B 50%, #27272A 100%)',
      studioDeep: '#18181B',
      glassBg: 'rgba(24, 24, 27, 0.68)',
      glassStrongBg: 'rgba(9, 9, 11, 0.88)',
      glowOuter: 'rgba(113, 113, 122, 0.32)',
      glowInner: 'rgba(244, 244, 245, 0.16)',
      accentText: '#18181B',
      accentSoft: '#E4E4E7',
      swatchHex: '#18181B',
      waveDot: '212, 212, 216',
      waveHaloCenter: '228, 228, 231',
      waveHaloOuter: '161, 161, 170',
      waveCoreCenter: '250, 250, 250',
      waveCoreOuter: '212, 212, 216',
    },
  },
  {
    id: 'white-gray',
    name: 'Abu-abu & Putih',
    headline: 'Tampil Rapi Setiap Langkah',
    description:
      'Bukan sekadar tas harian biasa. Kanvas water-repellent dengan aksen tali abu-abu slate ini menjaga barang bawaan tetap aman, ringan, dan tertata sepanjang hari.',
    catalogSubtitle:
      'Siluet minimalis berbahan kanvas water-repellent dan kulit abu-abu slate, dirancang untuk mobilitas kerja maupun perjalanan singkat.',
    tagline: 'Ringkas, kokoh, dan siap menemani harimu',
    storyHeadline: 'Presisi Putih & Abu-abu untuk Profesional',
    storyDesc:
      'Didirikan di Jakarta, TAS TNG memadukan ketangguhan kanvas Cordura 600D anti-air dengan detail kulit abu-abu slate. Setiap jahitan dirancang agar perangkat kerja Anda terlindungi dengan estetika modern yang tenang.',
    atelierImgSrc: productAsset('tas_detail_gray_stitching'),
    atelierImgAlt: 'Detail jahitan bartack kanvas putih dan aksen abu-abu TAS TNG',
    heroSrc: productAsset('tas_white_gray'),
    heroAlt: 'Tas Kanvas Putih Minimalis dengan Tali Abu-abu',
    toteDesc: 'Kanvas anti-air dengan tali abu-abu slate & slot laptop 14".',
    selempangSrc: productAsset('tas_selempang_gray'),
    selempangAlt: 'Tas Selempang Abu-abu',
    selempangTitle: 'Selempang Abu-abu',
    selempangDesc: 'Ringkas dengan tali putih kontras untuk mobilitas cepat.',
    ranselSrc: productAsset('tas_backpack_white_gray'),
    ranselAlt: 'Tas Ransel Bisnis Putih & Abu-abu',
    ranselDesc: 'Kapasitas 18L dengan bantalan punggung ergonomis & tali abu-abu.',
    briefcaseSrc: productAsset('tas_briefcase_white_gray'),
    briefcaseAlt: 'Tas Kerja Briefcase Putih & Abu-abu',
    briefcaseDesc: 'Siluet terstruktur dengan aksen kulit abu-abu & slot laptop 15 inci.',
    detailGallery: [
      {
        src: productAsset('tas_detail_gray_interior'),
        alt: 'Isi dan kompartemen dalam tas Abu-abu',
        caption: 'Isi & Kompartemen',
      },
      {
        src: productAsset('tas_detail_gray_laptop'),
        alt: 'Slot laptop 14 inci berbantalan Abu-abu',
        caption: 'Slot Laptop 14"',
      },
      {
        src: productAsset('tas_detail_gray_stitching'),
        alt: 'Detail jahitan bartack dan ritsleting YKK Abu-abu',
        caption: 'Jahitan & YKK',
      },
      {
        src: productAsset('tas_detail_gray_waterproof'),
        alt: 'Tekstur kanvas anti-air Cordura 600D Abu-abu',
        caption: 'Anti-Air 600D',
      },
      {
        src: productAsset('tas_detail_gray_lifestyle'),
        alt: 'Tas Abu-abu bersama perlengkapan harian',
        caption: 'Gaya Harian',
      },
    ],
    theme: {
      bgGradient: 'linear-gradient(135deg, #0F172A 0%, #1E293B 48%, #334155 100%)',
      studioDeep: '#1E293B',
      glassBg: 'rgba(30, 41, 59, 0.64)',
      glassStrongBg: 'rgba(15, 23, 42, 0.86)',
      glowOuter: 'rgba(100, 116, 139, 0.38)',
      glowInner: 'rgba(226, 232, 240, 0.20)',
      accentText: '#334155',
      accentSoft: '#E2E8F0',
      swatchHex: '#64748B',
      waveDot: '203, 213, 225',
      waveHaloCenter: '226, 232, 240',
      waveHaloOuter: '148, 163, 184',
      waveCoreCenter: '241, 245, 249',
      waveCoreOuter: '203, 213, 225',
    },
  },
];

export const SIZE_SPECS: Record<
  BagSize,
  {
    label: string;
    width: string;
    height: string;
    depth: string;
    laptop: string;
    price: number;
    originalPrice: number;
  }
> = {
  '8L': {
    label: '8L (Ringkas)',
    width: '26',
    height: '34',
    depth: '10',
    laptop: 'Tablet / 11"',
    price: 389000,
    originalPrice: 499000,
  },
  '12L': {
    label: '12L (Harian)',
    width: '30',
    height: '40',
    depth: '13',
    laptop: 'Laptop 14"',
    price: 429000,
    originalPrice: 549000,
  },
  '18L': {
    label: '18L (Kerja & Travel)',
    width: '34',
    height: '45',
    depth: '16',
    laptop: 'Laptop 16"',
    price: 489000,
    originalPrice: 619000,
  },
};

export interface CatalogProduct {
  id: string;
  category: ProductCategory;
  capacityLabel: string;
  defaultSize: BagSize | '14L';
  badge?: string;
  badgeStyle?: 'solid' | 'glass';
  price: number;
  getTitle: (v: ColorwayVariant) => string;
  getDescription: (v: ColorwayVariant) => string;
  getImage: (v: ColorwayVariant) => { src: string; alt: string };
}

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: 'tote-eksekutif',
    category: 'tote',
    capacityLabel: '12L • TOTE',
    defaultSize: '12L',
    badge: 'Unggulan',
    badgeStyle: 'solid',
    price: 429000,
    getTitle: () => 'Tote Eksekutif Putih',
    getDescription: (v) => v.toteDesc,
    getImage: (v) => ({ src: v.heroSrc, alt: `Tas Tote Eksekutif ${v.name}` }),
  },
  {
    id: 'selempang',
    category: 'selempang',
    capacityLabel: '8L • SELEMPANG',
    defaultSize: '8L',
    price: 449000,
    getTitle: (v) => v.selempangTitle,
    getDescription: (v) => v.selempangDesc,
    getImage: (v) => ({ src: v.selempangSrc, alt: v.selempangAlt }),
  },
  {
    id: 'ransel-bisnis',
    category: 'ransel',
    capacityLabel: '18L • RANSEL',
    defaultSize: '18L',
    badge: 'Baru',
    badgeStyle: 'glass',
    price: 589000,
    getTitle: () => 'Ransel Bisnis Putih',
    getDescription: (v) => v.ranselDesc,
    getImage: (v) => ({ src: v.ranselSrc, alt: v.ranselAlt }),
  },
  {
    id: 'briefcase-eksekutif',
    category: 'briefcase',
    capacityLabel: '14L • BRIEFCASE',
    defaultSize: '14L',
    price: 649000,
    getTitle: () => 'Briefcase Eksekutif',
    getDescription: (v) => v.briefcaseDesc,
    getImage: (v) => ({ src: v.briefcaseSrc, alt: v.briefcaseAlt }),
  },
];

export function formatRupiah(amount: number): string {
  return 'Rp ' + amount.toLocaleString('id-ID');
}

export interface CartItem {
  key: string;
  productId: string;
  title: string;
  colorwayId: ColorwayId;
  colorwayName: string;
  size: string;
  price: number;
  imageSrc: string;
  quantity: number;
}
