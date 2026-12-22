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
    atelierImgSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrBXUTF7OZ5vfU46mAuwk8zbtjHSmajPUZp4np6qGvbINVx0q1FgKYFOVCRokCqy1YmqI4PHrNUNO35g7zR2vgpFoKKFNksh-vgFNHyNStF9jiKpQeixxesIGJEuCBtBv9-CWi2ckJK9BEG9-8M4aP-5M5U7Prf4-rS9eHpVxh5OZhFcMHs2rHLwmgtdKf_CuHLaupZ9OVfR75qBiRqw0wiTDs8kvcffqD9K3cDBY75nY7K6WXAwBaPMciw8xg',
    atelierImgAlt: 'Detail pengerjaan kanvas putih dan kulit biru royal TAS TNG',
    heroSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrAqEhDX6FH3Qn5tV915CYWcKYJWkJW0wKREN97syiPQVE_n6fKXTkMts1HKQXIqFS02t05IQqLgLuVAJ61uSs-QGt4qXDcLc0K9IS9b4znejQLNgGUGYYYty55la5x5NH9NLJdP9qiWJjgaHVzCpUMlsnSkaZWuwcSFJN0WzRr6qATRtdHGXq8gOHNVvApUigDUVE2vv7_-MxXqFBvN6oj1yDjpQs9ELUGfbTS0Aa7WmfiJKjhYxihyBg',
    heroAlt: 'Tas Kanvas Putih Minimalis dengan Tali Biru Royal',
    toteDesc: 'Kanvas anti-air dengan tali biru royal & slot laptop 14".',
    selempangSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrB3pqMtWTyyjFGwZJjHWHeQGSybOeciPlcOVr4qhGJwx7aUq1JlekU3verHposPE3K1OFX2lqVt2U53LMOzUwBx-SUsZy7lSCXLBcOz7BI1r50txgebNzPH11d48jwv82Au1dxyk9qlHpwI_SZChJGjzo9lXKlT4ki-A6QiQjw7sSFFFs18x1q46aVxmwMF8SVW_XIEVeEnQSz7hHH3DBxlYRJhITkEHQkCtRCGSc3s-93L2NSqMyCReQ',
    selempangAlt: 'Tas Selempang Biru Royal',
    selempangTitle: 'Selempang Biru Royal',
    selempangDesc: 'Ringkas dengan tali putih kontras untuk mobilitas cepat.',
    ranselSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrCj3zhmbCMRjoSJrwwYE4Fh4f81eb36Kqkry550geijxRVTWfIAH0Zav6YF0h-M83NCy2kT8c4XZpzDNe-xpbUd_aCbDGRHgN52kwqdj96J1mKkbmUfhyGDLHVIK8X4-PK9c92bUSz4bLiD3zKyRAgq0upUU0pIIzaa8mlTWUxtVNs6GDhlXlkiJhYAXZwyS-vtHPopluOR3DpVChg-sVJFb5wQXArcqEA4imfcgqSTYKQapGvbnWuVSpZqKI30Jooz',
    ranselAlt: 'Tas Ransel Bisnis Putih & Biru',
    ranselDesc: 'Kapasitas 18L dengan bantalan punggung ergonomis & tali biru.',
    briefcaseSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrCXHoqoTNsir0shel1RVriOxx1B78bFIuRj-tPxjE-4K016bEwE1CtoEhiBkTGX-Cx39C2j5q4YsMkuZ7ibEcVZFbyaU5-GU_WRrnbQBSHkco6hNJSc4uMinFbyRA6uWVQgWv3HUWqs6W2c3u5lIkpDOtYP0T2KIPWGn2hfMJVVBiW_X1zXNs6T7QCQMdYXQythed2C3K39EB2V_radKYRsdTneWl0ojdzJcs2SN802u7U6eOZ5ZnHAVqNkOtAJ6oJypB0',
    briefcaseAlt: 'Tas Kerja Briefcase Putih & Biru',
    briefcaseDesc: 'Siluet terstruktur untuk dokumen rapat & laptop 15 inci.',
    detailGallery: [
      {
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrAgMkAfZQNR-unY9ZBALvslo_Gv4JEz5fA_GumZERsFDZDEVeXNS2XOMRHm8kuwBfq2NhJNWzSNiPY6bDIggN3ENgltbl0lipun8DGrcRrSaaJzCVfQnKasSsk9SHKz-KOwHMtCfi_cNjFxLxow2mjbf6VaSZ-FL2OL0r37xfBRiJEfxXtRHdpbx_goMOqA522Iwt-9S9rsoBrl4TIX1_InyKNw78KhB26weLKSnHMMlyGuElImqdlBMRbda6Q',
        alt: 'Isi dan kompartemen dalam tas Biru Royal',
        caption: 'Isi & Kompartemen',
      },
      {
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrBAC0qNoRYGBLGdf-7gxhxOOVC3gJVZHZRrI0dDUCZhNSZ2rgGedvWUE8f1ytyt-5OtNlxofTYvF-3IvVZ3Khn_FwyEgTWP5A_SUXPS5gAPgbXOsL-hZFtVLRAcZhMG4sDx_JfwSjdfS7XMYLWDCnFpb-yvhsxtJSIS5C-H2JtrEmM9_sJXjTcdk0UJZR-aly9MpOaBRQPn8EN2bwO9ckL0WbLsSTrJ-K18l08npCZuMU2buhmsyIq-YKFHYtqqEuM4',
        alt: 'Slot laptop 14 inci berbantalan Biru Royal',
        caption: 'Slot Laptop 14"',
      },
      {
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrDHTmXG-lAgsUeLN2vNzxpr2Fn_hAih_HGuh9o--qkTs6mOlGobsUOo2TkBYz4qZHyhc89ujlFc3s7zgWlsNw_SzXjbWoafb88fsMmd5i9YhJb1qUWcmwwhswby8rGYUjJ4NOmxRZNikrxnv4vZhid_d9o1lO6fEa2RsutqR9i_t1wayLCAD9cPKiLxB2IBA-36DBTWYTZKQW-y7DwpubQ35KZX2MX9khjx69iVJmwqard4yEOnkkzw-HZibWtlzg',
        alt: 'Detail jahitan bartack dan ritsleting YKK Biru Royal',
        caption: 'Jahitan & YKK',
      },
      {
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrBwM19sHUVzi-aQzTxGK8jtkdjEPgRlTHNlPDHQfHaj2P-gQTYHaz2_jUqcNuLdRRM3cwHP08Ksm7NgUaAOImIPvlwp4OUDlYOSDeL0Bm8KVbrdMaCIHPWfVKy9a7RQktFKF2eFrakcxs4XIZZ6av4bigSsXLbRyBr1i6L0W_yoyEDnauF2s2YsR-hLc2UL7Es5caJJosRvrt_TDWaaSHYF_CkC5ToTOUk60r0NDuKnXVTp63-_wU1SvLNtg73MEbM',
        alt: 'Tekstur kanvas anti-air Cordura 600D Biru Royal',
        caption: 'Anti-Air 600D',
      },
      {
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrD-uSFksd4hUzh46SOQKEdlUjkOOyae4AyS-PtR1Fyfy19lETmL48GD3f1MqTK9zauLn2sTX-LdP8nofEMrdEwCn7fRG9s5NChYeftYNraV6nYgduc4YdU_1-tcnN6gH6_ZYby_vgJ3qXIkL7ww7XYpkQxoLcYPqMEv_Pogmxocm4qkt0otc2F_9vAp53sgupDzvFV6wTmFhjmO3RPnMocBXFi1i1Pl7edYq0OEtkfu3dG6QdX7LU3HcgVSq_Xt6g',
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
    atelierImgSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrAUzOp7T60naj0WUkD81LKipJjgJxgDjDuOfBrUGBxmasrEyEm6TLAlKX0LNwnIlG_yCuLxuVDJIgc5M6IXKJwsMSZC11mNZywRD7R-Iz5NnFdF1V1smX8XuuuBp0VyVbi648gDcF_yB2EGAHk3orctDCmnmZJr_KJE3F1lCzby6LLGnMod6IfPUaY_0wUAHmGp5PBVbWtRczW8i3XQ3XbBmyYeHetl7WFjzEEtAf5C_EzxtAkhFoDdcgXczqHLo-cmMFggIH4',
    atelierImgAlt: 'Detail jahitan bartack kanvas putih dan aksen oranye TAS TNG',
    heroSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrC0aeMv3WodJAuYg4jjqlbrmOBps6Q6ybV4xlzgi1sb_XoGFV80esLJ856ws_Lb-0fY729lZCUS3-GRNvqcG6cEo_0lG2AFjrHLG4S7DwRICznqXoTlns5VXq0N6ZWYnDM1c8X1zYq6xPQ56t-A0dkQLAAxmxcorizJsosVjY130CqCBu9fIxYIqDk_u4JZcdUK1tZdxgVoef2oeXCFhmHQiYWZtkEMJykOHgg_rgHDyDmRfHuFIZgQ5BM',
    heroAlt: 'Tas Kanvas Putih Minimalis dengan Tali Orange',
    toteDesc: 'Kanvas anti-air dengan tali oranye hangat & slot laptop 14".',
    selempangSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrCP-lQMmoUfyxQkD7dJfsCtw_rVTowYUroNtizIHeZ3n6FZCtAwrbcPJy_aynqx-HOy294Wby83NROIgEq2xNsAOQt7HsFLPCQCywJWbCy3I6e8ZSgtluvX2tR3BGYdC30e6GZcjwdJGEZdp_kNGb-pn6sI7TBvXbbwMbDES47_ycO1a5wUK1Um9fy47Re1F-JoF5cIzuEhWSBMDW9GNFYH7ZJP_8zyO3usQM3XnLDgkaseBtvXzg2LB549obutLQ',
    selempangAlt: 'Tas Selempang Orange',
    selempangTitle: 'Selempang Orange',
    selempangDesc: 'Ringkas dengan tali putih kontras untuk mobilitas cepat.',
    ranselSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrB1fF2KmxlJZMNlYDdOSbU81tuvtSq92LGgoZ-vX6cBJ_rzPePYYhpcltQMUqzOMMR3x5AVjCgwjCi4OexddqUco__WNsAx0Ypa0Eni0AkRjDwfOTQxt6VGC-cksBxgLp9ePc0EkyxGd_ya7peBDr-NcGKKNs5MHJEY5lCuC-RnFvzzqnwPX34oOvbpE7oxxgs5ykqOGd76m7QdYd7WQzOl0ba3MC45OzoCUQB01ZTVih9ketfubr1Z6v4xDT_mmjMd1-Y',
    ranselAlt: 'Tas Ransel Bisnis Putih & Orange',
    ranselDesc: 'Kapasitas 18L dengan bantalan punggung ergonomis & tali oranye.',
    briefcaseSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrBskFfnSfiXc2ipSvv0FiJT8UMRkhWkVSckeAOBpUQnZ4VQ9UUAIZ1mT8I1qX2hDcXGvmb0wW3Jph4Ug3kynMA7JTkHtI_0KoAlhOuJVq-8M1g9m6GpWjM-DG1N47RVMXaS0bzIY25kET3a2drfG7_aZ7vFC4tGpFxuI906JGHTAvXjhiaNmiw8ayOgWnSiHd-NehkHofDPUI8C9wQe55kxI8WwybdwWiPsX3IngqhNr0ppBgfv18mZeQQGYKHo2cIYh3aOPg',
    briefcaseAlt: 'Tas Kerja Briefcase Putih & Orange',
    briefcaseDesc: 'Siluet terstruktur dengan aksen kulit oranye & slot laptop 15 inci.',
    detailGallery: [
      {
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrCB3QbcvLbOeU2AGoWj9FlUe1iSxygKaz9T_CqSDYX3tZ56RAfomQxJSIydUI9YYfrfEjrWeLmExyziONN-OKnzclxABCDhEoqsCeQjrXracruWYHbAanoJL-tY5I5M5twOiNsEGbVPikvbRwn-ctdyuZ4SgpKsuGm3S9ycyBO8UANgPeQWBg8zjt1THRKVaH3KAoo0CTglO-1fNMoBPUi47uO2dZE5zIcLQd8xxEYduOlfknBKVmicP3QbY5ZDJDFnA96htg',
        alt: 'Isi dan kompartemen dalam tas Orange',
        caption: 'Isi & Kompartemen',
      },
      {
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrC4VhA8FYeQHl8n99dvvCSa9eS8XTStQzlXGzXIcuJT6JPUPZiC04HQQMzD4g8yc8q7YkoTqH_98r7Rp5PQO09teG12Wul8dMG7SJpwYIzPz1exyoAqZ0cx9pGmwSZyvFMnObN0Eeqo-tGbTm4e4SNUI-8Od11-OW4trpQKanoCvjwQy1mlosMILMaiAcUaRXKgp0viQYGTnyYMDYMbz7UsfFgz-ekMjvXlpSYN3tjtIxgNMxVHma77KMhdg245QJgHIqI',
        alt: 'Slot laptop 14 inci berbantalan Orange',
        caption: 'Slot Laptop 14"',
      },
      {
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrAUzOp7T60naj0WUkD81LKipJjgJxgDjDuOfBrUGBxmasrEyEm6TLAlKX0LNwnIlG_yCuLxuVDJIgc5M6IXKJwsMSZC11mNZywRD7R-Iz5NnFdF1V1smX8XuuuBp0VyVbi648gDcF_yB2EGAHk3orctDCmnmZJr_KJE3F1lCzby6LLGnMod6IfPUaY_0wUAHmGp5PBVbWtRczW8i3XQ3XbBmyYeHetl7WFjzEEtAf5C_EzxtAkhFoDdcgXczqHLo-cmMFggIH4',
        alt: 'Detail jahitan bartack dan ritsleting YKK Orange',
        caption: 'Jahitan & YKK',
      },
      {
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrCFLLKd4INOyCBV89WHmDPpe-nIMXyDQL9BAgancJ2R4vzTy2_DEcvBhCWGxvGHxE5JkRpQQ_gIyzohXkEU4iwPKcuDunfEEWuX0xAqBRO0CpGBuc114RMXGbYiRoG9hD5CBNyhGdO_lF5TRYMaDra5oUkxvQvP2zlVVci5iR_2VRobpf4MEmDqTGHCEkjVIKSEbw52Nf4rpkfS-7wv39N68EfZ8Cjwk9TyA2hosaWojxDfOzXKN8s38BAhlDQ-3xZ-TEkR3Sc3',
        alt: 'Tekstur kanvas anti-air Cordura 600D Orange',
        caption: 'Anti-Air 600D',
      },
      {
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrAOJ7VFK3qAFo-C1LUMWHcW4iqUF1ZGV_8wW5RjuYvbVHTfFsNv6bwOOTKyOkxM1CaWcqE-hdXA2ZZ29A4GHFLkw-2yTz3RabjBq6ijTmgcEuxuNMKOpLr5QQ8T_wk6Ywtkaau7ahNLA0B9H0JLdNYqP1yj_SYHEat9CBguAoVx3NFsz_fH-45Zz9fsivNn2HRAnIQCOvIPJqrOYm7pdNmZuMSCsT5ROK-xdlDbEsYIQ37FOzcd4EwqNLR1tFSnwjwO8wkIycs',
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
    atelierImgSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrBRUhp_n2FA0Ca9vV0k_EKLGcpgSAtbqnioS14V9s0qCN49XPlnPjs7B1yYiiphrKlE3jTAg5RESmf7ZIXQPN8j5K3qbcnJNTxC_5wECJFCpow_0hEIW5myGq15GQ7tAjw4KFdhL4jrWK-00MZgmIBxUCK3TFMPiYsEXpwzFlXbhRZQDianpCwNqmltR0lRN_eOwU9TrpS1ifYIyeYDZvoYFz5tYg9tSfVnmLO5Drf5ajhqdvxRcVQZX4BSaZqpRBeI2TaL_A',
    atelierImgAlt: 'Detail jahitan bartack kanvas putih dan aksen hitam TAS TNG',
    heroSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrCHU115ohpF1kUG-5gBdCFfOgDP1oT08xpBN1THTET90CpwiRj0-eqMh7d2L9IpduIxsUQLsIdi8upxf-3U6jn43cGWBht9o7HSgqhl2A0C-et5710AZpeLAlKhwjkAk33Oz9-eOd5Le5uy86i57WP7AJjmiaruR9fRr4s9rwzqmHSwN4XdZU8AQnGy5A59EX1lUydihO7h5bcTWNR5oJqYZeV2AMUAfKEWWCB3cXkWKMyeyYTPw3TDb_E',
    heroAlt: 'Tas Kanvas Putih Minimalis dengan Tali Hitam',
    toteDesc: 'Kanvas anti-air dengan tali hitam obsidian & slot laptop 14".',
    selempangSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrAEXBFneZC_OqVsO367qpLn4gU0n1TTt7UW4SaH1XAsKwS7hE_w4AHgg_WHL-HLmSllkCVlD46Gol-QH8UtZSSGMZ1358Zo3qtGcVuglZhrViZ9O6E_JGtn_QM_m7nVQiW3n763lFcqLftjivLNggqMLVtsm7ilQlrAKDtgtxVMbx1NjyKtNAu5S_ZCoWvQLCIXcaurBDN_OleqSy95nZ8lVb9b6WkTNS12NlKGuFhDpMzaQKuP4LV7i-w2AJED',
    selempangAlt: 'Tas Selempang Hitam',
    selempangTitle: 'Selempang Hitam',
    selempangDesc: 'Ringkas dengan tali putih kontras untuk mobilitas cepat.',
    ranselSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrBHBh1yG8mT7oAyGcJP15kA0XGqFZnMA2Se_qK5anSmpPPMDVXqpj9d2Ig05iWbMzZeKyikRNt1X7rWxsNk6xR2DA8zwRlHIRdDZYhJO9ErmpfBNYGcaLuods7kSAk1Hn_0UbmxOgiRF5UeelPCN0T2A_GHYm0DQMhMGuT4_VJSeEc2mP-YuveYNxp9EVVhzz6XioMRj3XGIxRqpfaZkfGTP_uQhWp6FVQdTwyRgOkirf8n89ZwizMDPTlLfVG1yxM1YUQ',
    ranselAlt: 'Tas Ransel Bisnis Putih & Hitam',
    ranselDesc: 'Kapasitas 18L dengan bantalan punggung ergonomis & tali hitam.',
    briefcaseSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrAzq2S9SSPS6pkygcM7QWDLdTphecLO5kdvlqkVSGi9fFA4Pw9TFL72QOkaRW7Li_P-ygYiB_PBr2H4LXKk0_RM3R5C4XZmE8zrUNo-bn-J9dq42UlPECmweYduhMRzKHR2QBGkiy0rlTNcjVUDGifgqnYa4HcHNpgE8B3K70zXq-iO6iHV1XAB6BSzSNbcNI07EtDvgjLSVTftMCnF5xiGyGb17K-ontUBHbGbdtejraUJO0GvATQgLC5Cz6mM1oMl4ms',
    briefcaseAlt: 'Tas Kerja Briefcase Putih & Hitam',
    briefcaseDesc: 'Siluet terstruktur dengan aksen kulit hitam & slot laptop 15 inci.',
    detailGallery: [
      {
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrDaTd6CdcOfsblGiZle-eMaOFnwuKQQZXuNBz3JvKW9jSg2HruCNqzZ4KTuaJS0L3JqxfZfDomnZWRj_1HrqCugRdsd93P76rn3KPC5yFaLjrpXEzGxZEjqbwhR5cj8gtFM4WsFJFdyr2uP4Oz1KPGt9IjBsFZGk97qiM8aKod_0kZfCFoRf5dxuxq4L7vm5z1N7xE3sdNwG0pmMaAJOGTdwzvsj2CE1-kqZVQxcYOLXAWEic2d5TkAni1YPN07-gqXDg1u',
        alt: 'Isi dan kompartemen dalam tas Hitam',
        caption: 'Isi & Kompartemen',
      },
      {
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrCgTVIuHMhqG5nYdBHM7i9oR4iu1DibMz0dg_D4NveL5E_IIMsBcjWdLaIRLrQfiZf3ae6d8b4Z2P7Xih6_CDiW0YgpKDk5eyNHOUt5cCGAbxo_9IqnDHkUGpJqbBCOsWi4wZbLNtUeDdNHfluo9fMKxwUB8UtC1sK0xqq9RNxLL1WG785iY1Qcgi-qBO6XRAQcM3_gZxFHSOIeRdNYXXh5tXQiIzo4MJxJJzbVrDjN2foG6OxE-Vckv2GzQEgeqs95HA',
        alt: 'Slot laptop 14 inci berbantalan Hitam',
        caption: 'Slot Laptop 14"',
      },
      {
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrBRUhp_n2FA0Ca9vV0k_EKLGcpgSAtbqnioS14V9s0qCN49XPlnPjs7B1yYiiphrKlE3jTAg5RESmf7ZIXQPN8j5K3qbcnJNTxC_5wECJFCpow_0hEIW5myGq15GQ7tAjw4KFdhL4jrWK-00MZgmIBxUCK3TFMPiYsEXpwzFlXbhRZQDianpCwNqmltR0lRN_eOwU9TrpS1ifYIyeYDZvoYFz5tYg9tSfVnmLO5Drf5ajhqdvxRcVQZX4BSaZqpRBeI2TaL_A',
        alt: 'Detail jahitan bartack dan ritsleting YKK Hitam',
        caption: 'Jahitan & YKK',
      },
      {
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrDydEtaEoc2B7EnQABUK1fjydId_10ghLFz6nIOAU0x4rTJlmJ7hiknG1mKu4GFBXdi8bEd0XljaeR8IPn0dRuKgqHpBS_lTgNnZUA1rfB7TsmkBkhRjqBcUQc8PiHnytLq0_17py4XRwBkg3h39_cd-VVDMDcyHVQW5kIGBZS4B8MYm0v5NYbm9pRDnW8BG3QuE229U3BBMbjiipkyp3CKIw3c5Qb-fS-EZsPJr2XaxzLO_ASHI0ovVVJuX8bXpMwMFCJ8HJg',
        alt: 'Tekstur kanvas anti-air Cordura 600D Hitam',
        caption: 'Anti-Air 600D',
      },
      {
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrB4KJ3eWk2ljSEDjvnQNJ5NV0hDx7SqOL_RtGnOu36VNvW-MsflwLLDd0bhGhgxX9L1aHT0ztkpLYCzBQ0lSlac84QoNn711ubf2sct-JUvYkLvC9lnIQEsj19aCdUPI5gHFX-51K_cUL3NzZ7S2BlRo1gLwt3kXNMrGy1xwXjF7FIpo8jcFyshNwI_-fkCSpKYN11hrq-5RL0PCuTs15Fm78ImLoRk3FqzM5iGHT2KgaXTlqX5RBrBPnpAZr6FqIbio2rXCA',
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
    atelierImgSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrCbV3fgnI7w9MlLEs-TsTPRDoY_PFGgjmTmBQPz04H3YNOAZlS-FBQrP39inaJuv0SciVvoOmIV1RAA4ebbHLSH9i4L-WRvJKrzFE_dIQTovu2zNHekQ3Z4aZsdyF6SLB89HCd2mAOsRM3c4fqjejbasCcFKDwll6hiW-6b8z9GP9cH38kP_Rwx04mJ2hc2ZwUlDPdEIjERboZ0aHizCwOw3QrvM0FdJie0VFEMmlHfZODH3BqqzbB24FLdSvTIBF183lnc',
    atelierImgAlt: 'Detail jahitan bartack kanvas putih dan aksen abu-abu TAS TNG',
    heroSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrD93EbCMQtKROAtYZy1rlzAkxF2H7VXdjdsgw_1yJvdanoqUVkPlK18QwlxpF2FVkWPNxT572owNvQOmuLUffFpK7mWgMAnPRhkp3CKj74rmEfSdnS-dxo6fmQPtIibKV0Mu_wHJOV5b0MDD5DUlecGk9EsQC5Fpay3kAXp_miDu3Kvo2d28hOK6egH6xmdFb0jubTBfffXqdYUGg3dQRAxr2PKNffZqx41-09Yyv1QWxBzk67Xq_QG',
    heroAlt: 'Tas Kanvas Putih Minimalis dengan Tali Abu-abu',
    toteDesc: 'Kanvas anti-air dengan tali abu-abu slate & slot laptop 14".',
    selempangSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrBIMb03qcPOh2i95aTAzts1YtGRIrrGXLseN6yx7uK1CVoh3LYvqMgQH4meEnQYVoLoyboZUwhRXdryzP6u7wigDOa_ovDYnYLqmI3urRDuEEj1UDSDbsHBqflpvx64Cpx6PFwlkqw3qtfnUHTFSzUPBxBqueDly8GZ6W880XZWihxvg56I9NAAvujqOq1q5DSS9K_sQEO3dHqgy8aIQJ8nSe5IMDzxzL7czA188u9Q1QG2fCvHpIh5ZXRKWA',
    selempangAlt: 'Tas Selempang Abu-abu',
    selempangTitle: 'Selempang Abu-abu',
    selempangDesc: 'Ringkas dengan tali putih kontras untuk mobilitas cepat.',
    ranselSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrB1M6MyaZFiMHm2syQqmXTYDpOg5KUoZ-cQ2ZYzaaC_yHN9Xvkj-pK3lMS42MMpOk7F8N20n8oE6fs9mAwP97q6LphuJh1IpWb2TO8lybtTITNzAPI5akjeYIOiILNnM-VQYWdpq9Vhxkx7HVf2KVFHJiJfkiJ8tgSvivfbSRJXSJYnuj_0x21MiKxD3RcaZQMCwoogn7rT_vyl5BclQJG5oBE-4nOCppAiqbTrRxdRV-qOd_OEwyJ3zxOqq06lbvUWLQ',
    ranselAlt: 'Tas Ransel Bisnis Putih & Abu-abu',
    ranselDesc: 'Kapasitas 18L dengan bantalan punggung ergonomis & tali abu-abu.',
    briefcaseSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrCkzI_l1eD4ZCKGX3WssN9tF5ZNvw8OU_NBSEPhRzMBuBg4Z3tVkp-LZYut2IrGyjqnd91ZdgB84q9ELfpFradsNbl5O_NAXV3YccksnvCUPm69_flKZk_b4S34AlPML7MKsqedzhpuWR-xqlClxCuA7Mf7uxUNskMaRRMQS2dJuX5CKNSzqJsMCmqGwraOVp2zjYfpBNVbxu4G2sKrAiwWM2Dqw75zzNGRdPuYfptkuLcbarjl6ZRNPXYD-i3I313z60c',
    briefcaseAlt: 'Tas Kerja Briefcase Putih & Abu-abu',
    briefcaseDesc: 'Siluet terstruktur dengan aksen kulit abu-abu & slot laptop 15 inci.',
    detailGallery: [
      {
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrBRMkEBdnLbse-NHJSmgomSPwp9vJMswTlEBjQHB35EBCj_r7IHMvNC9T-4zAUalA4FMPUWGSOBEG3jfNxEONzy_sddgQlYeJteG3AM82Cr_90MpAXh3jLALp7O_fmcDQ6TTXTcpMxfvUX_7sEkVFwGxmDflSfbofJsaATgIUqFN6V56DTIB8-Eq2SJK-DgaEl4X8JzP_rDuhwcP53xsTCSYGhbHMZZbNAQPUeW9FEkZIaX0fGJjWYyCAMtPgTl7rrKCA',
        alt: 'Isi dan kompartemen dalam tas Abu-abu',
        caption: 'Isi & Kompartemen',
      },
      {
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrD7UntVv8HxK26TGMai1uS9H0KOr-QLk5BIVNgSPyXP704gRZmAR2IiuMnze3wtsTQW_f83QCY6AHcKsKpAL--A1zXlAekLhiK34VH-lnYaF7IYKZFM2sX0cMrBp8T85QDOw8x7L9JyE0_s2mT3gY4tuetcaSuGkbmluJmsBgxz23wPjzkpvuhKnT1hs62lTG1Xth4i7fW9c6gDClv7Ex6kqRVR_Y3gaha55p1aYjXaNjzFp5AuFqQt0vDbbli-wt2B',
        alt: 'Slot laptop 14 inci berbantalan Abu-abu',
        caption: 'Slot Laptop 14"',
      },
      {
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrCbV3fgnI7w9MlLEs-TsTPRDoY_PFGgjmTmBQPz04H3YNOAZlS-FBQrP39inaJuv0SciVvoOmIV1RAA4ebbHLSH9i4L-WRvJKrzFE_dIQTovu2zNHekQ3Z4aZsdyF6SLB89HCd2mAOsRM3c4fqjejbasCcFKDwll6hiW-6b8z9GP9cH38kP_Rwx04mJ2hc2ZwUlDPdEIjERboZ0aHizCwOw3QrvM0FdJie0VFEMmlHfZODH3BqqzbB24FLdSvTIBF183lnc',
        alt: 'Detail jahitan bartack dan ritsleting YKK Abu-abu',
        caption: 'Jahitan & YKK',
      },
      {
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrCNNYqFH7VIqvgBgTEph8NXC4Jn8uvqDSjGi0PRoV8CI2OC7HADYa7H_STWfs7inHWL2bqbUp5ZRP1ra7LSnXS_ElBhRAXCgH0Tqd5LCqST0qiZ4QCb2aIcfLYZdU2kzYNjldfh7Gz2M-aDwrB_cPtydDYo8cMi7tWublBPf7DC0mR-3dxP3gez16YRvjsC1QtraOQb7rCPEyUBgJ4wBJ_nkqEGoxZUYpbqBQISaKmnFBHpKdwG8gHb0kR_myMW-Gg5-9-jNg',
        alt: 'Tekstur kanvas anti-air Cordura 600D Abu-abu',
        caption: 'Anti-Air 600D',
      },
      {
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrD3NctSTONrNI9o_S1hZliU4ritdQDvdburMo65kJVgIFXl-5BOZXXsOIWdQmp1aBqjVfsj-JhtfjVbwqomtLPHBQ9lYpEixsPP47pR5CZ16I_G1KkyOKTPR0UNv2nLuV1E3ZiDNq0TdFLQRihy8JJr-YRkWoSMe417eiNPZ1fQcJ0IoAxdQI28xkLWmm01U_3fIgB4Ea4dAtaeussjzSd7q4t89Gb_1Y3Rk8sUbw7fz9Y2w1ithBzrSYSaerQE7PcDYEUp',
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
