import { Equipment, Booking, UserProfile } from '../types';

export const INITIAL_USER: UserProfile = {
  id: "usr-kasongo-1",
  name: "Jean Kasongo",
  email: "jean.kasongo@katangamines.cd",
  phone: "+243 81 234 5678",
  company: "Kasongo BTP & Mining Solutions",
  address: "Av. Mobutu No 45, Gombe",
  city: "Kinshasa",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcieWbQcsPGNPsAWVJRGZRkSM8yAE7g5T1LZSG_-4mX-ChsPHLw592XD6UAMBRFYTdkXP5qUntd3BIKBOawBVay3f-lTlzzw0UN-Nc11zeseCwVluHSVd-SM3rSLq1VIDRHeSVly1A2LyZXo18XSgZmNBDoKFDCJ7p15k7J0tvMArilfQ5Xz3_tTO25jWEY1eVLr2w1gKJ1OAgtCzsF-rFF3DbWNfOxAcHdsXAFwSI_lbH5zeE5UIzOw",
  isVerified: true,
  role: "Client & Loueur Certifié",
  accountType: "both",
  activeRole: "client",
  balanceUSD: 14500,
  totalEarningsUSD: 18200,
  listedEquipmentIds: ["bulldozer-cat-d8r", "volvo-a40g"],
};

export const CITIES_DRC = [
  "Toutes les localisations",
  "Kinshasa",
  "Lubumbashi",
  "Kolwezi",
  "Likasi",
  "Matadi",
  "Boma",
  "Goma",
  "Bukavu",
  "Kisangani"
];

export const EQUIPMENTS_DATA: Equipment[] = [
  {
    id: "cat-320d-l",
    title: "Caterpillar 320D L",
    model: "320D L",
    category: "engins_btp",
    categoryLabel: "Engins BTP",
    typeLabel: "Excavatrice sur chenilles",
    power: "148 HP",
    weight: "21,500 kg",
    maxDepth: "6.64 m",
    fuel: "Diesel (410L)",
    engine: "Cat C6.4 ACERT",
    dailyRate: 1100,
    status: "disponible",
    location: "Lubumbashi, Haut-Katanga",
    city: "Lubumbashi",
    rating: 4.9,
    reviewCount: 28,
    year: 2024,
    isNew: false,
    createdAt: "2026-06-10",
    description: "Excavateur robuste idéal pour les travaux de terrassement lourds et l'exploitation minière. Équipé d'une cabine climatisée avec protection ROPS. Historique d'entretien complet disponible sur demande. Machine livrée avec plein de carburant et opérateur certifié.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAj_XB2Um-asHzXgSsFDpmPeGA--3x7X-okTyJ7mJFXZ7NvbtJjlQYzBLQLjM1Uol7SAZ-ph6L5PnGTYgwxshFyEgEDc2UimRjo00PlnUoSmYeySLeXXcmac4kgc1c0TnV5lQS5Kl-v3IulIybCgKH9AGoig7DBJj0QRQy5T32LKGukVubbrAZJC8DmtFl8PwqZeT8Yvk2DEqIvKlxp8xpfVhTA9JtnEPzi0d3nVPXbeLmIYk7kQEqAqg",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBsGhTUsul04Gp63-jxUWU0IV0nsZiVvWlfLf8JM4PyrdnVLFGDYZCQAx45XsdMB-G_h6Os3ttV7RRm2GBnWLREGHJVkIXbsm_1Vuvsa4FITqBTX0wLtVK9ZrX94OJk5nggu5I-bLiwSk_gg3PQW0qVKsb3zN2D_wJ4UL62zH2c-GQp1teshSiRRiA6sAi9r17AEOrFEdXn_Z5dNTQqAhEAYRKweo8X8O9USOhRK86t_Lcs6ipcX_UD1g",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBkY4dixfgPh44NBKEjJY_OfNzDXVmEMzwns124IslpCsBQv1YFB5JdGhh7Q1Q0KNvyf1j4eKi2ebYt59fU0jRwrIH7eIIeOB34lt4MCGA8A4YMZP6B_p04D_edWQRKxKbzfU5PuV_135SP1fKvvtezcyHrx9ibM9L5kBFh41CLwKyrr-G2TUrG5Fz1Dko9W7RyrGb5aS1va-qVycEt6kRUUrfwnUQ6XfFHG1hCaGGl0BgNmcJq9QOqOA",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCM66IbASShgrJqdlVlIxLiHithomI3lgdBNTpeH-5yXlfsT9SNW8GYKY50ZoMVjC_eCtlD5MGLL9TgkMgF2aPNwR-tWMOrMOld3lYqvpIN6oRmERfoSzJXqoImxQgqeD5r45rEw4XgKeOypsNx2OukWyNT-AcDhaZuw-jvi7WNP9r7p-QW54zT6nKGyt2LO7QSJW1JE8cv_zBDFcLLJPCFYKTyKqIWIDm4jL0bAXSSRRxJSy3Chy1ckg"
    ],
    reviews: [
      {
        id: "rev-1",
        authorName: "Michel Kalala",
        companyName: "Société Congolaise de Terrassement (SCT)",
        rating: 5,
        date: "04 Août 2026",
        comment: "Excellente machine. Nous l'avons louée pendant 3 semaines pour le terrassement d'une carrière à Ruashi. Aucun temps d'arrêt imprévu, l'opérateur fourni par Mobilo maîtrise parfaitement le terrain et les consignes de sécurité minière.",
        projectType: "Terrassement minier",
        location: "Lubumbashi",
        verified: true,
        helpfulCount: 14
      },
      {
        id: "rev-2",
        authorName: "Patrick Ilunga",
        companyName: "Katanga Infrastructures SARL",
        rating: 5,
        date: "22 Juillet 2026",
        comment: "Livraison ponctuelle sur notre chantier de Likasi via porte-char. Le système hydraulique est impeccable et la consommation de carburant conforme aux fiches constructeur.",
        projectType: "Aménagement de voirie",
        location: "Likasi",
        verified: true,
        helpfulCount: 8
      },
      {
        id: "rev-3",
        authorName: "Dieudonné Mwamba",
        companyName: "Mining Supply & Services",
        rating: 4,
        date: "15 Juin 2026",
        comment: "Très bon engin de BTP, propre et bien entretenu. Le support technique a répondu en moins de 15 minutes lorsque nous avions besoin d'un graissage additionnel.",
        projectType: "Décapage de piste",
        location: "Kolwezi",
        verified: true,
        helpfulCount: 5
      }
    ],
    specs: {
      engine: "Cat C6.4 ACERT",
      weight: "21,500 kg",
      fuel: "Diesel (410L)",
      maxDepthOrCapacity: "6.64 m",
      maxDepthOrCapacityLabel: "PROF. MAX"
    },
    provider: {
      name: "Kinshasa Heavy Equip Solutions",
      verified: true,
      city: "Lubumbashi",
      province: "Haut-Katanga",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoKSsQzmm2SjJLCtLj5QvvQqFNHfrs3V30X6vBlPUrlipwsnMQ4HtKjMD3RSZRXg_Ya7t-JRewxMF-VW5DFvldp-UJyysXrq9NqzFHFH2NwT9AOjKL3ie9ZXlNJ2Ex0D7KOdvAPTR5oJk5FykMJGkzhPjgFVKfaNbu75PfIgkugb45z9w09W26FbyRO0NelJ-GH5lJGqAS8Z71kxFR3Mo8I7I74WO27yoYs4gNncUJ5Hijphp3P0nZRA",
      phone: "+243 81 000 0000",
      responseRate: "98% en moins de 15 min"
    }
  },
  {
    id: "bulldozer-cat-d8r",
    title: "Bulldozer Caterpillar D8R",
    model: "D8R Série II",
    category: "engins_btp",
    categoryLabel: "Engins BTP",
    typeLabel: "Bouteur sur chenilles",
    power: "305 HP",
    weight: "37,500 kg",
    capacity: "Lame SU 8.7 m³ + Ripper",
    fuel: "Diesel (625L)",
    engine: "Cat 3406C DITA",
    dailyRate: 1650,
    status: "disponible",
    location: "Kolwezi, Lualaba",
    city: "Kolwezi",
    rating: 5.0,
    reviewCount: 31,
    year: 2025,
    isNew: true,
    createdAt: "2026-08-01",
    description: "Bouteur lourd Caterpillar D8R haute performance équipé de lame semi-universelle et ripper monodent. Idéal pour l'ouverture de pistes, le décapage de morts-terrains miniers et les grands terrassements en RDC.",
    images: [
      "https://images.unsplash.com/photo-1579829366248-204fe8413f31?auto=format&fit=crop&w=1200&q=80",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAj_XB2Um-asHzXgSsFDpmPeGA--3x7X-okTyJ7mJFXZ7NvbtJjlQYzBLQLjM1Uol7SAZ-ph6L5PnGTYgwxshFyEgEDc2UimRjo00PlnUoSmYeySLeXXcmac4kgc1c0TnV5lQS5Kl-v3IulIybCgKH9AGoig7DBJj0QRQy5T32LKGukVubbrAZJC8DmtFl8PwqZeT8Yvk2DEqIvKlxp8xpfVhTA9JtnEPzi0d3nVPXbeLmIYk7kQEqAqg"
    ],
    reviews: [
      {
        id: "rev-d8-1",
        authorName: "Alain Mbuyi",
        companyName: "Grand Katanga Mining Group",
        rating: 5,
        date: "08 Août 2026",
        comment: "Monstre de puissance ! Utilisé sur un banc de roche dure à Kolwezi avec ripper. Rendement exceptionnel et facture B2B reçue en quelques minutes après validation.",
        projectType: "Décapage minier",
        location: "Kolwezi",
        verified: true,
        helpfulCount: 19
      },
      {
        id: "rev-d8-2",
        authorName: "David Tshibanda",
        companyName: "Travaux Publics & Routes RDC",
        rating: 5,
        date: "27 Juillet 2026",
        comment: "Machine 2025 comme neuve. Climatisation parfaite pour les températures chaudes de l'après-midi, châssis et trains de roulement impeccables.",
        projectType: "Ouverture de piste RN39",
        location: "Kolwezi",
        verified: true,
        helpfulCount: 11
      }
    ],
    specs: {
      engine: "Cat 3406C 14.6L",
      weight: "37.5 Tonnes",
      fuel: "Diesel (625L)",
      maxDepthOrCapacity: "8.7 m³",
      maxDepthOrCapacityLabel: "CAPACITÉ LAME"
    },
    provider: {
      name: "Lualaba Mining Fleet",
      verified: true,
      city: "Kolwezi",
      province: "Lualaba",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoKSsQzmm2SjJLCtLj5QvvQqFNHfrs3V30X6vBlPUrlipwsnMQ4HtKjMD3RSZRXg_Ya7t-JRewxMF-VW5DFvldp-UJyysXrq9NqzFHFH2NwT9AOjKL3ie9ZXlNJ2Ex0D7KOdvAPTR5oJk5FykMJGkzhPjgFVKfaNbu75PfIgkugb45z9w09W26FbyRO0NelJ-GH5lJGqAS8Z71kxFR3Mo8I7I74WO27yoYs4gNncUJ5Hijphp3P0nZRA",
      phone: "+243 82 444 8899",
      responseRate: "99% en moins de 10 min"
    }
  },
  {
    id: "grue-liebherr-ltm1050",
    title: "Grue Mobile Liebherr 50T",
    model: "LTM 1050-3.1",
    category: "engins_btp",
    categoryLabel: "Engins BTP",
    typeLabel: "Grue Mobile Télescopique",
    power: "367 HP",
    weight: "36,000 kg",
    capacity: "50 Tonnes max",
    fuel: "Diesel (410L)",
    engine: "Liebherr D936L A6",
    dailyRate: 1800,
    status: "disponible",
    location: "Kinshasa, Limete",
    city: "Kinshasa",
    rating: 4.9,
    reviewCount: 22,
    year: 2024,
    isNew: false,
    createdAt: "2026-05-18",
    description: "Grue tout-terrain 3 essieux avec flèche télescopique de 38 mètres + extension 16m. Prête pour le levage industriel lourd, montage d'usines et charpentes métalliques sur Kinshasa et le Kongo Central.",
    images: [
      "https://images.unsplash.com/photo-1541888946425-d0fbb186c5f7?auto=format&fit=crop&w=1200&q=80",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCdsUBZ5MC7ig-R0CpGgfpELqqr5f72Hoe6iC_O98NV83S5KVic8DszuopKyPtfVTsvly43xK6bu9tJwovPhPpBApcK8FZ-vNYLUPV-MKBYV6EV0kn8keOu5k1oH4ZJ9go1pTjkLfdtUvGxWSyJOzXMtePlu1SdXQCl906rc0KTuUWKOLXXABjm31PMDQFOdsv2lRjQzWB9h6fT_B3IiYgpDqdKCJoqbvH1B3qvs8lxWXLDwKDSFLncuw"
    ],
    reviews: [
      {
        id: "rev-grue-1",
        authorName: "Christian Bolamba",
        companyName: "Kinshasa Construction Métallique",
        rating: 5,
        date: "01 Août 2026",
        comment: "Levage de 12 fermes métalliques lourdes pour un entrepôt à Limete Industriel. Grutier certifié très précis et attentif à toutes les zones de sécurité.",
        projectType: "Montage industriel",
        location: "Kinshasa",
        verified: true,
        helpfulCount: 9
      }
    ],
    specs: {
      engine: "Liebherr 6-cylindres",
      weight: "36,000 kg",
      fuel: "Diesel (410L)",
      maxDepthOrCapacity: "50 Tonnes / 38m",
      maxDepthOrCapacityLabel: "CAPACITÉ LEVAGE"
    },
    provider: {
      name: "Kinshasa Levage & Manutention",
      verified: true,
      city: "Kinshasa",
      province: "Kinshasa",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoKSsQzmm2SjJLCtLj5QvvQqFNHfrs3V30X6vBlPUrlipwsnMQ4HtKjMD3RSZRXg_Ya7t-JRewxMF-VW5DFvldp-UJyysXrq9NqzFHFH2NwT9AOjKL3ie9ZXlNJ2Ex0D7KOdvAPTR5oJk5FykMJGkzhPjgFVKfaNbu75PfIgkugb45z9w09W26FbyRO0NelJ-GH5lJGqAS8Z71kxFR3Mo8I7I74WO27yoYs4gNncUJ5Hijphp3P0nZRA",
      phone: "+243 81 777 8899",
      responseRate: "100% en moins de 15 min"
    }
  },
  {
    id: "komatsu-pc210-8",
    title: "Komatsu PC210-8",
    model: "PC210-8",
    category: "engins_btp",
    categoryLabel: "Engins BTP",
    typeLabel: "Excavatrice sur chenilles",
    power: "165 HP",
    weight: "22.5 T",
    maxDepth: "6.62 m",
    fuel: "Diesel (400L)",
    engine: "Komatsu SAA6D107E-1",
    dailyRate: 950,
    status: "disponible",
    location: "Kolwezi, Lualaba",
    city: "Kolwezi",
    rating: 4.8,
    reviewCount: 19,
    year: 2023,
    isNew: false,
    createdAt: "2026-03-22",
    description: "Excavatrice moyenne à haute productivité pour les carrières et chantiers de terrassement du Katanga. Système hydraulique HydrauMind exclusif offrant une grande précision.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCM66IbASShgrJqdlVlIxLiHithomI3lgdBNTpeH-5yXlfsT9SNW8GYKY50ZoMVjC_eCtlD5MGLL9TgkMgF2aPNwR-tWMOrMOld3lYqvpIN6oRmERfoSzJXqoImxQgqeD5r45rEw4XgKeOypsNx2OukWyNT-AcDhaZuw-jvi7WNP9r7p-QW54zT6nKGyt2LO7QSJW1JE8cv_zBDFcLLJPCFYKTyKqIWIDm4jL0bAXSSRRxJSy3Chy1ckg",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAj_XB2Um-asHzXgSsFDpmPeGA--3x7X-okTyJ7mJFXZ7NvbtJjlQYzBLQLjM1Uol7SAZ-ph6L5PnGTYgwxshFyEgEDc2UimRjo00PlnUoSmYeySLeXXcmac4kgc1c0TnV5lQS5Kl-v3IulIybCgKH9AGoig7DBJj0QRQy5T32LKGukVubbrAZJC8DmtFl8PwqZeT8Yvk2DEqIvKlxp8xpfVhTA9JtnEPzi0d3nVPXbeLmIYk7kQEqAqg"
    ],
    reviews: [
      {
        id: "rev-pc210-1",
        authorName: "Roger Mukendi",
        companyName: "Katanga Quarry Solutions",
        rating: 5,
        date: "14 Juillet 2026",
        comment: "Parfaite pour notre carrière de concassage. Excellente réactivité des vérins et consommation modérée.",
        projectType: "Extraction carrière",
        location: "Kolwezi",
        verified: true,
        helpfulCount: 6
      }
    ],
    specs: {
      engine: "Komatsu SAA6D107E-1",
      weight: "22.5 Tonnes",
      fuel: "Diesel (400L)",
      maxDepthOrCapacity: "6.62 m",
      maxDepthOrCapacityLabel: "PROF. MAX"
    },
    provider: {
      name: "Congo Heavy Equipment Ltd",
      verified: true,
      city: "Kolwezi",
      province: "Lualaba",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoKSsQzmm2SjJLCtLj5QvvQqFNHfrs3V30X6vBlPUrlipwsnMQ4HtKjMD3RSZRXg_Ya7t-JRewxMF-VW5DFvldp-UJyysXrq9NqzFHFH2NwT9AOjKL3ie9ZXlNJ2Ex0D7KOdvAPTR5oJk5FykMJGkzhPjgFVKfaNbu75PfIgkugb45z9w09W26FbyRO0NelJ-GH5lJGqAS8Z71kxFR3Mo8I7I74WO27yoYs4gNncUJ5Hijphp3P0nZRA",
      phone: "+243 82 111 2233",
      responseRate: "95% en moins de 30 min"
    }
  },
  {
    id: "cat-950-gc",
    title: "Caterpillar 950 GC",
    model: "950 GC",
    category: "engins_btp",
    categoryLabel: "Engins BTP",
    typeLabel: "Chargeuse sur pneus",
    power: "225 HP",
    weight: "18.8 T",
    capacity: "3.3 m³",
    fuel: "Diesel (290L)",
    engine: "Cat C7.1",
    dailyRate: 1200,
    status: "disponible",
    location: "Kinshasa, Gombe",
    city: "Kinshasa",
    rating: 5.0,
    reviewCount: 34,
    year: 2025,
    isNew: true,
    createdAt: "2026-07-28",
    description: "Chargeuse sur pneus haut rendement spécialement conçue pour les opérations de chargement de granulats, matériaux de construction et terrassement rapide.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCdsUBZ5MC7ig-R0CpGgfpELqqr5f72Hoe6iC_O98NV83S5KVic8DszuopKyPtfVTsvly43xK6bu9tJwovPhPpBApcK8FZ-vNYLUPV-MKBYV6EV0kn8keOu5k1oH4ZJ9go1pTjkLfdtUvGxWSyJOzXMtePlu1SdXQCl906rc0KTuUWKOLXXABjm31PMDQFOdsv2lRjQzWB9h6fT_B3IiYgpDqdKCJoqbvH1B3qvs8lxWXLDwKDSFLncuw",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBkY4dixfgPh44NBKEjJY_OfNzDXVmEMzwns124IslpCsBQv1YFB5JdGhh7Q1Q0KNvyf1j4eKi2ebYt59fU0jRwrIH7eIIeOB34lt4MCGA8A4YMZP6B_p04D_edWQRKxKbzfU5PuV_135SP1fKvvtezcyHrx9ibM9L5kBFh41CLwKyrr-G2TUrG5Fz1Dko9W7RyrGb5aS1va-qVycEt6kRUUrfwnUQ6XfFHG1hCaGGl0BgNmcJq9QOqOA"
    ],
    reviews: [
      {
        id: "rev-950-1",
        authorName: "Serge Ntumba",
        companyName: "BTP Kinshasa Béton SARL",
        rating: 5,
        date: "05 Août 2026",
        comment: "Godet de 3.3 m³ parfait pour alimenter notre centrale à béton. Vitesse de cycle rapide et cabine spacieuse et climatisée.",
        projectType: "Centrale à béton",
        location: "Kinshasa",
        verified: true,
        helpfulCount: 12
      }
    ],
    specs: {
      engine: "Cat C7.1 Tier 3",
      weight: "18,800 kg",
      fuel: "Diesel (290L)",
      maxDepthOrCapacity: "3.3 m³",
      maxDepthOrCapacityLabel: "CAPACITÉ GODET"
    },
    provider: {
      name: "Mobilo Logistique Kinshasa",
      verified: true,
      city: "Kinshasa",
      province: "Kinshasa",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoKSsQzmm2SjJLCtLj5QvvQqFNHfrs3V30X6vBlPUrlipwsnMQ4HtKjMD3RSZRXg_Ya7t-JRewxMF-VW5DFvldp-UJyysXrq9NqzFHFH2NwT9AOjKL3ie9ZXlNJ2Ex0D7KOdvAPTR5oJk5FykMJGkzhPjgFVKfaNbu75PfIgkugb45z9w09W26FbyRO0NelJ-GH5lJGqAS8Z71kxFR3Mo8I7I74WO27yoYs4gNncUJ5Hijphp3P0nZRA",
      phone: "+243 81 888 9900",
      responseRate: "100% en moins de 10 min"
    }
  },
  {
    id: "volvo-a40g",
    title: "Volvo A40G",
    model: "A40G",
    category: "camions",
    categoryLabel: "Camions & Transport",
    typeLabel: "Tombereau Articulé",
    power: "469 HP",
    weight: "30.7 T",
    capacity: "39 T (Charge utile)",
    fuel: "Diesel (480L)",
    engine: "Volvo D13J",
    dailyRate: 1500,
    status: "disponible",
    location: "Kolwezi, Lualaba",
    city: "Kolwezi",
    rating: 4.7,
    reviewCount: 14,
    year: 2024,
    isNew: false,
    createdAt: "2026-04-12",
    description: "Tombereau articulé de 39 tonnes pour le transport lourd sur pistes minières et grands terrassements. Confort supérieur et motricité 6x6 tout-terrain.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCmz_HFvJvEy1NdFQuZP6dJTksw_t7AtGnCIbFj1zHqGAnXS6XD-8IUtBn1BtGwVGHtW8Nna9A9TJq_5hPiSJdJ9fvyFgq0YTGa7qyuJMJHdeMzXX5qBZRsDU16kflpWITA7L8n_kg3iU7cHrwXJPDIpX1C1KpKFgP8fl52xFVkuse7-sf2mtHjg02AV4emuTj5Un-YPHv7yb9k0J4Oit0MxS_oeTZMSLuNxyHZlSErY4Kz140tZ3U-kw"
    ],
    reviews: [
      {
        id: "rev-volvo-1",
        authorName: "Gustave Kanyinda",
        companyName: "Lualaba Haulage Services",
        rating: 5,
        date: "19 Juillet 2026",
        comment: "Capacité de 39 tonnes testée en conditions réelles de boue et de fortes pentes. Les suspensions et le frein moteur Volvo sont imbattables.",
        projectType: "Transport minier",
        location: "Kolwezi",
        verified: true,
        helpfulCount: 7
      }
    ],
    specs: {
      engine: "Volvo D13J 13L",
      weight: "30.7 T à vide",
      fuel: "Diesel (480L)",
      maxDepthOrCapacity: "39 Tonnes",
      maxDepthOrCapacityLabel: "CHARGE UTILE"
    },
    provider: {
      name: "Katanga Mining Logistics",
      verified: true,
      city: "Kolwezi",
      province: "Lualaba",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoKSsQzmm2SjJLCtLj5QvvQqFNHfrs3V30X6vBlPUrlipwsnMQ4HtKjMD3RSZRXg_Ya7t-JRewxMF-VW5DFvldp-UJyysXrq9NqzFHFH2NwT9AOjKL3ie9ZXlNJ2Ex0D7KOdvAPTR5oJk5FykMJGkzhPjgFVKfaNbu75PfIgkugb45z9w09W26FbyRO0NelJ-GH5lJGqAS8Z71kxFR3Mo8I7I74WO27yoYs4gNncUJ5Hijphp3P0nZRA",
      phone: "+243 85 444 3322",
      responseRate: "90% en moins de 1h"
    }
  },
  {
    id: "mercedes-actros-3340",
    title: "Camion Mercedes Actros",
    model: "Actros 3340 6x4",
    category: "camions",
    categoryLabel: "Camions",
    typeLabel: "Tracteur Routier & Benne",
    power: "400 HP",
    weight: "14.2 T",
    capacity: "40 Tonnes",
    transmission: "Automatique PowerShift",
    fuel: "Diesel (500L)",
    engine: "OM 460 LA",
    dailyRate: 300,
    status: "disponible",
    location: "Matadi, Kongo Central",
    city: "Matadi",
    rating: 4.9,
    reviewCount: 42,
    year: 2024,
    isNew: false,
    createdAt: "2026-05-30",
    description: "Tracteur routier Mercedes Actros réputé pour sa robustesse sur le corridor Kinshasa-Matadi. Transmission automatique intelligente réduisant la consommation de carburant.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBwwrECAuxuUQE9tAwr6NuDh2B17Fo_sMZBCag-3lBM3ZhvfWHOo502TZ3N9M5yttTZwJs6V5-HUDD-a1yA9U0mgXFRcU1JSldlwHcHs3B-dDzygA_r2kI73RafzZPFP2kq5cNGYle66Gf7GKhmrT8XuXSIWsfIYtyLd03z7kbjz9CWvhFehtvJHKp4m2-fuvHen6BS1v27rHSj3B2N4oAEp9CefaqICyHg8b0h0o5PTJl12UMsm8SYgg"
    ],
    reviews: [
      {
        id: "rev-actros-1",
        authorName: "Honoré Masudi",
        companyName: "Trans-Kongo Logistique",
        rating: 5,
        date: "03 Août 2026",
        comment: "Fret Kinshasa-Matadi sans aucun souci mécanique. Pneus en très bon état et boîte PowerShift très reposante pour le chauffeur.",
        projectType: "Fret portuaire",
        location: "Matadi",
        verified: true,
        helpfulCount: 15
      }
    ],
    specs: {
      engine: "Mercedes OM 460 LA",
      weight: "14,200 kg",
      fuel: "Diesel (500L)",
      maxDepthOrCapacity: "40 Tonnes",
      maxDepthOrCapacityLabel: "CAPACITÉ TRACTÉE"
    },
    provider: {
      name: "Trans-Kongo Fret Express",
      verified: true,
      city: "Matadi",
      province: "Kongo-Central",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoKSsQzmm2SjJLCtLj5QvvQqFNHfrs3V30X6vBlPUrlipwsnMQ4HtKjMD3RSZRXg_Ya7t-JRewxMF-VW5DFvldp-UJyysXrq9NqzFHFH2NwT9AOjKL3ie9ZXlNJ2Ex0D7KOdvAPTR5oJk5FykMJGkzhPjgFVKfaNbu75PfIgkugb45z9w09W26FbyRO0NelJ-GH5lJGqAS8Z71kxFR3Mo8I7I74WO27yoYs4gNncUJ5Hijphp3P0nZRA",
      phone: "+243 89 777 6655",
      responseRate: "97% en moins de 20 min"
    }
  },
  {
    id: "tracteur-john-deere-8r",
    title: "John Deere 8R 410",
    model: "8R 410",
    category: "tracteurs",
    categoryLabel: "Tracteurs & Agricole",
    typeLabel: "Tracteur Agricole Lourd",
    power: "410 HP",
    weight: "14,500 kg",
    capacity: "Attelage 9,000 kg",
    transmission: "e23 PowerShift",
    fuel: "Diesel (727L)",
    engine: "PowerTech PSS 9.0L",
    dailyRate: 650,
    status: "disponible",
    location: "Kinshasa / Bukanga Lonzo",
    city: "Kinshasa",
    rating: 4.8,
    reviewCount: 16,
    year: 2026,
    isNew: true,
    createdAt: "2026-08-10",
    description: "Tracteur de grande culture et aménagement agro-industriel. Parfait pour les grands domaines agricoles, le labour profond et la préparation de sols lourds en savane congolaise.",
    images: [
      "https://images.unsplash.com/photo-1592861956120-e524fc739696?auto=format&fit=crop&w=1200&q=80"
    ],
    reviews: [
      {
        id: "rev-jd-1",
        authorName: "Faustin Muela",
        companyName: "Agri-Parc Bukanga Lonzo Partenaires",
        rating: 5,
        date: "12 Août 2026",
        comment: "Nous avons labouré plus de 180 hectares de maïs en un temps record grâce à la puissance du moteur 410 HP et au guidage assisté.",
        projectType: "Labour agricole intensif",
        location: "Bandundu",
        verified: true,
        helpfulCount: 8
      }
    ],
    specs: {
      engine: "John Deere PowerTech 9.0L",
      weight: "14,500 kg",
      fuel: "Diesel (727L)",
      maxDepthOrCapacity: "410 HP",
      maxDepthOrCapacityLabel: "PUISSANCE NOMINALE"
    },
    provider: {
      name: "Agri-Congo Tech",
      verified: true,
      city: "Kinshasa",
      province: "Kinshasa",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoKSsQzmm2SjJLCtLj5QvvQqFNHfrs3V30X6vBlPUrlipwsnMQ4HtKjMD3RSZRXg_Ya7t-JRewxMF-VW5DFvldp-UJyysXrq9NqzFHFH2NwT9AOjKL3ie9ZXlNJ2Ex0D7KOdvAPTR5oJk5FykMJGkzhPjgFVKfaNbu75PfIgkugb45z9w09W26FbyRO0NelJ-GH5lJGqAS8Z71kxFR3Mo8I7I74WO27yoYs4gNncUJ5Hijphp3P0nZRA",
      phone: "+243 82 999 1122",
      responseRate: "92% en 45 min"
    }
  },
  {
    id: "tracteur-massey-ferguson-375",
    title: "Massey Ferguson MF 375",
    model: "MF 375 4WD",
    category: "tracteurs",
    categoryLabel: "Tracteurs & Agricole",
    typeLabel: "Tracteur Polyvalent 4x4",
    power: "75 HP",
    weight: "3,100 kg",
    capacity: "Relevage 2,145 kg",
    transmission: "Manuelle 8AV/2AR",
    fuel: "Diesel (108L)",
    engine: "Perkins 4.248",
    dailyRate: 220,
    status: "disponible",
    location: "Kikwit / Bandundu",
    city: "Kinshasa",
    rating: 4.9,
    reviewCount: 25,
    year: 2024,
    isNew: false,
    createdAt: "2026-02-15",
    description: "Tracteur agricole polyvalent 4 roues motrices, très simple d'entretien avec moteur Perkins réputé indestructible. Parfait pour les coopératives agricoles, le transport de récoltes et les fermes de moyenne dimension.",
    images: [
      "https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&w=1200&q=80"
    ],
    reviews: [
      {
        id: "rev-mf-1",
        authorName: "Célestin Bope",
        companyName: "Coopérative Paysanne du Kwilu",
        rating: 5,
        date: "25 Juin 2026",
        comment: "Robuste, pièces facilement trouvables, démarrage au quart de tour. Très bon rapport qualité/prix pour nos récoltes de manioc.",
        projectType: "Récolte & transport",
        location: "Kikwit",
        verified: true,
        helpfulCount: 10
      }
    ],
    specs: {
      engine: "Perkins 4.248 4-cylindres",
      weight: "3,100 kg",
      fuel: "Diesel (108L)",
      maxDepthOrCapacity: "75 HP",
      maxDepthOrCapacityLabel: "PUISSANCE"
    },
    provider: {
      name: "Agri-Congo Tech",
      verified: true,
      city: "Kinshasa",
      province: "Kinshasa",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoKSsQzmm2SjJLCtLj5QvvQqFNHfrs3V30X6vBlPUrlipwsnMQ4HtKjMD3RSZRXg_Ya7t-JRewxMF-VW5DFvldp-UJyysXrq9NqzFHFH2NwT9AOjKL3ie9ZXlNJ2Ex0D7KOdvAPTR5oJk5FykMJGkzhPjgFVKfaNbu75PfIgkugb45z9w09W26FbyRO0NelJ-GH5lJGqAS8Z71kxFR3Mo8I7I74WO27yoYs4gNncUJ5Hijphp3P0nZRA",
      phone: "+243 82 999 1122",
      responseRate: "92% en 45 min"
    }
  },
  {
    id: "bus-mercedes-of1721",
    title: "Bus Mercedes-Benz OF-1721",
    model: "OF-1721 Marcopolo",
    category: "bus",
    categoryLabel: "Bus & Transport Personnel",
    typeLabel: "Autocar Chantier 60 Places",
    power: "210 HP",
    weight: "11,000 kg",
    capacity: "60 Passagers",
    transmission: "Manuelle 6 rapports",
    fuel: "Diesel (300L)",
    engine: "Mercedes OM 924 LA",
    dailyRate: 380,
    status: "disponible",
    location: "Lubumbashi, Haut-Katanga",
    city: "Lubumbashi",
    rating: 4.9,
    reviewCount: 29,
    year: 2025,
    isNew: true,
    createdAt: "2026-08-05",
    description: "Transport sécurisé du personnel minier et ouvriers de chantiers. Suspension renforcée tout-chemin, climatisation intégrale et ceintures sur tous les sièges.",
    images: [
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80"
    ],
    reviews: [
      {
        id: "rev-bus-1",
        authorName: "Emmanuel Yamba",
        companyName: "Haut-Katanga Transport Personnel",
        rating: 5,
        date: "06 Août 2026",
        comment: "Transport quotidien de 60 mineurs entre Lubumbashi et le site de Kipushi. Véhicule très confortable, climatisation puissante et chauffeur très ponctuel.",
        projectType: "Navette personnel minier",
        location: "Lubumbashi",
        verified: true,
        helpfulCount: 16
      }
    ],
    specs: {
      engine: "OM 924 LA 4.8L Turbo",
      weight: "11,000 kg",
      fuel: "Diesel (300L)",
      maxDepthOrCapacity: "60 Places",
      maxDepthOrCapacityLabel: "CAPACITÉ ASSISE"
    },
    provider: {
      name: "Katanga Staff Transport",
      verified: true,
      city: "Lubumbashi",
      province: "Haut-Katanga",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoKSsQzmm2SjJLCtLj5QvvQqFNHfrs3V30X6vBlPUrlipwsnMQ4HtKjMD3RSZRXg_Ya7t-JRewxMF-VW5DFvldp-UJyysXrq9NqzFHFH2NwT9AOjKL3ie9ZXlNJ2Ex0D7KOdvAPTR5oJk5FykMJGkzhPjgFVKfaNbu75PfIgkugb45z9w09W26FbyRO0NelJ-GH5lJGqAS8Z71kxFR3Mo8I7I74WO27yoYs4gNncUJ5Hijphp3P0nZRA",
      phone: "+243 84 555 6677",
      responseRate: "96% en 15 min"
    }
  },
  {
    id: "bus-toyota-coaster",
    title: "Minibus Toyota Coaster 4x4",
    model: "Coaster 30 Places",
    category: "bus",
    categoryLabel: "Bus & Transport Personnel",
    typeLabel: "Minibus Tout-Terrain 30 Places",
    power: "150 HP",
    weight: "5,600 kg",
    capacity: "30 Passagers",
    transmission: "Manuelle 5 rapports",
    fuel: "Diesel (140L)",
    engine: "Toyota 1HD-FTE 4.2L",
    dailyRate: 250,
    status: "disponible",
    location: "Kolwezi, Lualaba",
    city: "Kolwezi",
    rating: 4.8,
    reviewCount: 38,
    year: 2024,
    isNew: false,
    createdAt: "2026-01-20",
    description: "Minibus 30 places robuste surélevé avec climatisation renforcée tropicalisée. Idéal pour les navettes quotidiennes des ingénieurs et techniciens vers les carrières et sites miniers.",
    images: [
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80"
    ],
    reviews: [
      {
        id: "rev-coaster-1",
        authorName: "Lambert Kazadi",
        companyName: "Geology & Mining Consultants",
        rating: 5,
        date: "29 Juillet 2026",
        comment: "Très bon minibus 4x4, nous a permis d'accéder aux concessions minières éloignées sans aucun enlisement. Propreté impeccable.",
        projectType: "Missions géologiques",
        location: "Kolwezi",
        verified: true,
        helpfulCount: 9
      }
    ],
    specs: {
      engine: "Toyota 4.2L Turbo Diesel",
      weight: "5,600 kg",
      fuel: "Diesel (140L)",
      maxDepthOrCapacity: "30 Places",
      maxDepthOrCapacityLabel: "CAPACITÉ ASSISE"
    },
    provider: {
      name: "Katanga Staff Transport",
      verified: true,
      city: "Kolwezi",
      province: "Lualaba",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoKSsQzmm2SjJLCtLj5QvvQqFNHfrs3V30X6vBlPUrlipwsnMQ4HtKjMD3RSZRXg_Ya7t-JRewxMF-VW5DFvldp-UJyysXrq9NqzFHFH2NwT9AOjKL3ie9ZXlNJ2Ex0D7KOdvAPTR5oJk5FykMJGkzhPjgFVKfaNbu75PfIgkugb45z9w09W26FbyRO0NelJ-GH5lJGqAS8Z71kxFR3Mo8I7I74WO27yoYs4gNncUJ5Hijphp3P0nZRA",
      phone: "+243 84 555 6677",
      responseRate: "96% en 15 min"
    }
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: "BK-2023-8841",
    equipmentId: "cat-320d-l",
    equipmentTitle: "Excavatrice CAT 320D L",
    equipmentCategory: "Engins BTP",
    equipmentImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAj_XB2Um-asHzXgSsFDpmPeGA--3x7X-okTyJ7mJFXZ7NvbtJjlQYzBLQLjM1Uol7SAZ-ph6L5PnGTYgwxshFyEgEDc2UimRjo00PlnUoSmYeySLeXXcmac4kgc1c0TnV5lQS5Kl-v3IulIybCgKH9AGoig7DBJj0QRQy5T32LKGukVubbrAZJC8DmtFl8PwqZeT8Yvk2DEqIvKlxp8xpfVhTA9JtnEPzi0d3nVPXbeLmIYk7kQEqAqg",
    weight: "21.5t",
    power: "148 HP",
    startDate: "12 Oct",
    endDate: "18 Oct",
    daysCount: 6,
    dailyRate: 1100,
    logisticFee: 250,
    totalAmount: 6850,
    status: "en_cours",
    returnDaysLeft: 3,
    progressPercent: 75,
    invoiceNumber: "INV-MOB-2023-8841",
    location: "Chantier RN1 N'sele, Kinshasa",
    withOperator: true,
    paymentMethod: "M-Pesa Entreprise",
    createdAt: "10 Oct 2023"
  },
  {
    id: "BK-2023-7490",
    equipmentId: "cat-950-gc",
    equipmentTitle: "Chargeuse CAT 950 GC",
    equipmentCategory: "Engins BTP",
    equipmentImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCdsUBZ5MC7ig-R0CpGgfpELqqr5f72Hoe6iC_O98NV83S5KVic8DszuopKyPtfVTsvly43xK6bu9tJwovPhPpBApcK8FZ-vNYLUPV-MKBYV6EV0kn8keOu5k1oH4ZJ9go1pTjkLfdtUvGxWSyJOzXMtePlu1SdXQCl906rc0KTuUWKOLXXABjm31PMDQFOdsv2lRjQzWB9h6fT_B3IiYgpDqdKCJoqbvH1B3qvs8lxWXLDwKDSFLncuw",
    weight: "18.8t",
    power: "225 HP",
    startDate: "01 Oct 2023",
    endDate: "05 Oct 2023",
    daysCount: 4,
    dailyRate: 1200,
    logisticFee: 300,
    totalAmount: 5100,
    status: "termine",
    invoiceNumber: "INV-MOB-2023-7490",
    location: "Carrière de Lutendele, Kinshasa",
    withOperator: true,
    paymentMethod: "Airtel Money",
    createdAt: "28 Sep 2023"
  },
  {
    id: "BK-2023-6218",
    equipmentId: "mercedes-actros-3340",
    equipmentTitle: "Camion Benne Mercedes Actros",
    equipmentCategory: "Camions",
    equipmentImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBwwrECAuxuUQE9tAwr6NuDh2B17Fo_sMZBCag-3lBM3ZhvfWHOo502TZ3N9M5yttTZwJs6V5-HUDD-a1yA9U0mgXFRcU1JSldlwHcHs3B-dDzygA_r2kI73RafzZPFP2kq5cNGYle66Gf7GKhmrT8XuXSIWsfIYtyLd03z7kbjz9CWvhFehtvJHKp4m2-fuvHen6BS1v27rHSj3B2N4oAEp9CefaqICyHg8b0h0o5PTJl12UMsm8SYgg",
    weight: "14.2t",
    power: "400 HP",
    startDate: "15 Sep 2023",
    endDate: "20 Sep 2023",
    daysCount: 5,
    dailyRate: 300,
    logisticFee: 200,
    totalAmount: 1700,
    status: "termine",
    invoiceNumber: "INV-MOB-2023-6218",
    location: "Corridor Kinshasa - Matadi",
    withOperator: true,
    paymentMethod: "Rawbank Virement",
    createdAt: "12 Sep 2023"
  }
];
