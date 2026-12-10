export const companyInfo = {
  name: "Mobileria Pisha",
  tagline: "Mjeshtëri në Dru. Elegancë pa Kompromis.",
  phone: "+383 49 335 005",
  // Lini bosh ("") që të mos shfaqet në faqe.
  email: "",
  address: "Drenas 13000, Kosovë",
  mapsUrl:
    "https://www.google.com/maps/place/Pisha+Kitchen/@42.6310404,20.8833843,17z/data=!4m6!3m5!1s0x13536f0d5ab693d3:0xa78000487177a2b9!8m2!3d42.6310404!4d20.8833843!16s%2Fg%2F11jzgtxxtq",
  mapsEmbed: "https://maps.google.com/maps?q=42.6310404,20.8833843&z=16&output=embed",
  whatsapp: "38349335005",
  social: {
    instagram: "https://www.instagram.com/pisha_kitchen/",
    facebook: "",
  },
};

export const navLinks = [
  { label: "Kryefaqja", href: "#hero" },
  { label: "Rreth Nesh", href: "#about" },
  { label: "Shërbimet", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Procesi", href: "#process" },
  { label: "Kontakt", href: "#contact" },
];

export const aboutTimeline = [
  {
    year: "2005",
    title: "Themelimi",
    description:
      "Mobileria Pisha u themelua me vizionin për të krijuar mobilie premium që kombinon traditën artizanale me dizajnin modern.",
  },
  {
    year: "2010",
    title: "Zgjerimi",
    description:
      "Hapëm ateljenë tonë të re me teknologji moderne prodhimi, duke rritur kapacitetin dhe cilësinë e punimeve.",
  },
  {
    year: "2015",
    title: "Ekspertiza",
    description:
      "U bëmë referencë në treg për kuzhina dhe dhoma gjumi me dizajn të personalizuar dhe materiale premium.",
  },
  {
    year: "2020",
    title: "Inovacioni",
    description:
      "Integruam teknologji CNC dhe sisteme moderne montimi për precizion maksimal në çdo projekt.",
  },
  {
    year: "Sot",
    title: "Ekselenca",
    description:
      "Më shumë se 500 projekte të realizuara me sukses, me përkushtim të palëkundur ndaj cilësisë dhe klientit.",
  },
];

export const services = [
  {
    id: "custom-kitchens",
    title: "Kuzhina me Porosi",
    icon: "ChefHat",
    description:
      "Projektojmë dhe prodhojmë kuzhina të personalizuara, të përshtatura me hapësirën dhe stilin tuaj.",
    items: [
      "Kuzhina moderne pa doreza",
      "Kuzhina me ishull",
      "Kuzhina në formë L dhe U",
      "Kuzhina lineare",
      "Kolona për pajisje inkaso",
      "Vitrina me xham dhe ndriçim",
    ],
    features: [
      "Dimensione sipas hapësirës suaj",
      "Materiale premium",
      "Ndriçim LED i integruar",
      "Mekanizma soft-close",
    ],
  },
  {
    id: "design",
    title: "Projektim dhe Vizualizim 3D",
    icon: "PenTool",
    description:
      "Shihni kuzhinën tuaj para se të prodhohet, me plan të detajuar dhe vizualizim 3D.",
    items: [
      "Planifikim i hapësirës",
      "Vizualizim 3D",
      "Kombinime ngjyrash dhe materialesh",
      "Optimizim i hapësirës së ruajtjes",
    ],
    features: [],
  },
  {
    id: "materials",
    title: "Materiale dhe Sipërfaqe Pune",
    icon: "Layers",
    description:
      "Zgjedhje e gjerë frontesh, sipërfaqesh pune dhe aksesorësh për çdo stil kuzhine.",
    items: [
      "Fronte mat, me shkëlqim ose me fletë druri",
      "Sipërfaqe pune guri, kuarci ose laminati",
      "Panele muri (backsplash) të përshtatura",
      "Aksesorë dhe mekanizma cilësorë",
    ],
    features: [],
  },
  {
    id: "installation",
    title: "Matje dhe Montim Profesional",
    icon: "Wrench",
    description:
      "Nga matjet në vend deri te montimi final, me ekipin tonë të specializuar.",
    items: [
      "Matje të sakta në ambient",
      "Transport dhe montim me precizion",
      "Vendosje e pajisjeve inkaso",
      "Kontroll cilësie në dorëzim",
    ],
    features: [],
  },
  {
    id: "renovation",
    title: "Rinovim Kuzhine",
    icon: "RefreshCw",
    description:
      "I japim pamje të re kuzhinës ekzistuese pa e ndërtuar gjithçka nga e para.",
    items: [
      "Ndërrim frontesh",
      "Sipërfaqe të reja pune",
      "Modernizim i ndriçimit",
      "Përmirësime funksionale",
    ],
    features: [],
  },
];

export const kitchenInstagram = "https://www.instagram.com/pisha_kitchen/";

const reel = (id: string) => `https://www.instagram.com/pisha_kitchen/reel/${id}/`;

export type PortfolioPhoto = {
  id: string;
  title: string;
  style: string;
  image: string;
};

export type PortfolioReel = {
  id: string;
  title: string;
  image: string;
  video: string;
  href: string;
};

// Photos are listed in the order the bento grid shows them; the first one is the large tile.
export const portfolioPhotos: PortfolioPhoto[] = [
  { id: "DfOw9ZaCF94", title: "Kuzhinë në formë L me vitrina të ndriçuara", style: "Moderne", image: "/kitchens/DfOw9ZaCF94.jpg" },
  { id: "Cu_fcAwgPQ8", title: "Kuzhinë me ishull dhe fronte druri", style: "Me ishull", image: "/kitchens/Cu_fcAwgPQ8.jpg" },
  { id: "C0XA3N2tKot", title: "Kuzhinë druri në formë L", style: "Dru natyral", image: "/kitchens/C0XA3N2tKot.jpg" },
  { id: "DWSQPtUiPFj", title: "Kuzhinë gri me sipërfaqe pune të zezë", style: "Minimaliste", image: "/kitchens/DWSQPtUiPFj.jpg" },
  { id: "DIg-hlysBUw", title: "Vitrinë me xham dhe profil të zi", style: "Detaj", image: "/kitchens/DIg-hlysBUw.jpg" },
  { id: "Cyk3ZBSMs_C", title: "Kuzhinë e bardhë me panel druri", style: "Klasike moderne", image: "/kitchens/Cyk3ZBSMs_C.jpg" },
  { id: "C3Z-8IoNJGg", title: "Kuzhinë lineare bardhë e zi", style: "Lineare", image: "/kitchens/C3Z-8IoNJGg.jpg" },
];

export const portfolioReels: PortfolioReel[] = [
  { id: "DX4z9ryI3De", title: "Kuzhinë me ishull", image: "/kitchens/DX4z9ryI3De.jpg", video: "/kitchens/DX4z9ryI3De.mp4", href: reel("DX4z9ryI3De") },
  { id: "DYeBANro9B8", title: "Kolonë me furrë dhe mikrovalë inkaso", image: "/kitchens/DYeBANro9B8.jpg", video: "/kitchens/DYeBANro9B8.mp4", href: reel("DYeBANro9B8") },
  { id: "DMBOrb7MvX4", title: "Kuzhinë me panel mermeri", image: "/kitchens/DMBOrb7MvX4.jpg", video: "/kitchens/DMBOrb7MvX4.mp4", href: reel("DMBOrb7MvX4") },
  { id: "DIswQkcg31i", title: "Kuzhinë klasike e bardhë", image: "/kitchens/DIswQkcg31i.jpg", video: "/kitchens/DIswQkcg31i.mp4", href: reel("DIswQkcg31i") },
];

export const whyChooseUs = [
  {
    title: "Materiale Premium",
    description: "Përdorim vetëm dru dhe materiale të klasit të parë nga furnizues të certifikuar.",
    icon: "Gem",
    stat: 100,
    suffix: "%",
    statLabel: "Cilësi Materialesh",
  },
  {
    title: "Punim Artizanal",
    description: "Çdo pjesë përpunohet me kujdes nga mjeshtër të kualifikuar me dekada përvoje.",
    icon: "Hand",
    stat: 20,
    suffix: "+",
    statLabel: "Vite Përvoje",
  },
  {
    title: "Dizajn i Personalizuar",
    description: "Krijojmë dizajne unike që reflektojnë stilin dhe nevojat tuaja specifike.",
    icon: "PenTool",
    stat: 500,
    suffix: "+",
    statLabel: "Projekte Unike",
  },
  {
    title: "Teknologji Moderne",
    description: "Kombinojmë mjeshtërinë tradicionale me teknologji CNC të avancuar.",
    icon: "Cpu",
    stat: 15,
    suffix: "+",
    statLabel: "Makineri CNC",
  },
  {
    title: "Cilësi Maksimale",
    description: "Kontroll rigoroz cilësie në çdo fazë të prodhimit dhe montimit.",
    icon: "Shield",
    stat: 99,
    suffix: "%",
    statLabel: "Kënaqësi Klientësh",
  },
  {
    title: "Përkushtim ndaj Klientit",
    description: "Jemi pranë jush nga konsultimi fillestar deri në montimin final.",
    icon: "Heart",
    stat: 24,
    suffix: "/7",
    statLabel: "Mbështetje",
  },
];

export const processSteps = [
  {
    step: 1,
    title: "Konsultimi Fillestar",
    description:
      "Takojmë klientin për të kuptuar nevojat, stilin dhe buxhetin e projektit.",
    icon: "MessageCircle",
  },
  {
    step: 2,
    title: "Matjet Profesionale",
    description:
      "Ekipi ynë kryen matje të sakta në ambient për dimensione perfekte.",
    icon: "Ruler",
  },
  {
    step: 3,
    title: "Projektimi",
    description:
      "Krijojmë vizualizime 3D dhe plane të detajuara për miratimin tuaj.",
    icon: "PenTool",
  },
  {
    step: 4,
    title: "Përzgjedhja e Materialeve",
    description:
      "Zgjedhim së bashku materialet, ngjyrat dhe përfundimet ideale.",
    icon: "Layers",
  },
  {
    step: 5,
    title: "Prodhimi",
    description:
      "Prodhojmë mobiljet me precizion maksimal në atelienë tonë moderne.",
    icon: "Factory",
  },
  {
    step: 6,
    title: "Montimi Final",
    description:
      "Instalojmë dhe montojmë profesionalisht çdo element në ambientin tuaj.",
    icon: "CheckCircle",
  },
];
