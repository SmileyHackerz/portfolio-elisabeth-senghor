import { PortfolioData } from "../types";
import { IMAGES } from "./images";

export const portfolio: PortfolioData = {
  seo: {
    title: "Djiindji Elisabeth Ndew Senghor | Creative Developer & Designer",
    description:
      "Premium creative portfolio of Djiindji Elisabeth Ndew Senghor. Discover elegant digital experiences, modern design, and highly scalable frontend architectures.",
  },
  personal: {
    firstName: "Djiindji Elisabeth",
    lastName: "Ndew Senghor",
    fullName: "Djiindji Elisabeth Ndew Senghor",
    role: "Étudiante en DUT2 GESTION | Créative",
    email: "elisabethsenghor3@gmail.com",
    phone: "+221 77 994 63 86",
    whatsapp: "+221 77 994 63 86",
    location: "Dakar, Sénégal",
    bio: "Je suis une jeune femme ambitieuse, introvertie et déterminée qui croit au pouvoir de la discipline. Entre réflexion et action, je construis la vie que j'imagine. Passionnée par la créativité, le savoir et l'évolution personnelle.",
    socials: [
      {
        name: "Instagram",
        url: "https://www.instagram.com/the_princessofjesus?igsh=OXdod3J3bGFxYmg0&utm_source=qr",
        icon: "instagram",
        handle: "@the_princessofjesus",
        followers: "10K+",
      },
      {
        name: "TikTok",
        url: "https://www.tiktok.com/@elisandew06?_r=1&_t=ZS-978IbRtneEx",
        icon: "tiktok",
        handle: "@elisandew06",
        followers: "5K+",
      },
      {
        name: "Snapchat",
        url: "https://www.snapchat.com/add/princessof_jsus?share_id=lITEIMNrSP-5tFimUAojoQ&locale=en_SN",
        icon: "snapchat",
        handle: "@princessof_jsus",
        followers: "Private",
      },
      {
        name: "X",
        url: "https://x.com/theprincessofj?s=21",
        icon: "x",
        handle: "@theprincessofj",
        followers: "1K+",
      },
      {
        name: "Pinterest",
        url: "https://pin.it/lTBqBfdpJ",
        icon: "pinterest",
        handle: "Aesthetic Board",
        followers: "2K+",
      },
    ],
  },
  identity: [
    {
      id: "optimiste",
      title: "Optimiste & Indépendante",
      description:
        "Cultivant une vision positive et pro-active, j'aborde chaque défi avec une autonomie affirmée et une énergie créative.",
      number: "01",
    },
    {
      id: "ambitieuse",
      title: "Ambitieuse & Déterminée",
      description:
        "Animée par l'excellence technique et esthétique, je relève les défis complexes avec une volonté constante de dépassement.",
      number: "02",
    },
    {
      id: "elegante",
      title: "Élégante & Authentique",
      description:
        "À la recherche d'une harmonie parfaite, je crée des expériences numériques sophistiquées qui reflètent ma véritable personnalité.",
      number: "03",
    },
  ],
  passions: [
    {
      id: "anime",
      title: "Anime & Culture\nJaponaise",
      image: IMAGES.passions.anime,
      size: "medium",
    },
    {
      id: "voyage",
      title: "Voyage",
      image: IMAGES.passions.voyage,
      size: "large",
    },
    {
      id: "lecture",
      title: "Lecture\n& Écriture",
      image: IMAGES.passions.lecture,
      size: "small",
    },
    {
      id: "cuisine",
      title: "Cuisine",
      image: IMAGES.passions.cuisine,
      size: "large",
    },
    {
      id: "creation",
      title: "Création\nde Contenu",
      size: "small",
    },
    {
      id: "taekwondo",
      title: "Taekwondo",
      image: IMAGES.passions.taekwondo,
      size: "medium",
    },
  ],
  services: [
    {
      id: "creative-development",
      title: "Creative Development",
      description:
        "Building immersive, performant, and accessible digital experiences using modern web technologies like React, WebGL, and Next.js.",
      features: [
        "Interaction Design",
        "Framer Motion / GSAP",
        "Creative UI/UX",
        "WebGL Experiences",
      ],
    },
    {
      id: "frontend-architecture",
      title: "Frontend Architecture",
      description:
        "Designing scalable, maintainable, and highly optimized codebases intended for large-scale applications and premium portfolios.",
      features: [
        "Next.js App Router",
        "Tailwind CSS Design Systems",
        "State Management",
        "Performance Audits",
      ],
    },
  ],
  projects: [
    {
      id: "ethereal-beauty",
      title: "Ethereal Beauty",
      client: "Luxury Cosmetics",
      category: "E-Commerce Experience",
      year: "2023",
      description:
        "A meticulously crafted e-commerce experience blending fluid animations with a timeless aesthetic. Nominated for Awwwards Mobile Excellence.",
      technologies: ["React", "GSAP", "Tailwind CSS", "Lenis Scroll"],
      thumbnail: "/assets/projects/ethereal-thumbnail.jpeg",
      images: [
        "/assets/projects/ethereal-1.jpeg",
        "/assets/projects/ethereal-2.jpeg",
        "/assets/projects/ethereal-3.jpeg",
      ],
      link: "https://example.com/ethereal",
    },
    {
      id: "lumina",
      title: "Lumina Studio",
      client: "Creative Agency",
      category: "Corporate Portfolio",
      year: "2024",
      description:
        "A dark-mode-first creative portfolio with seamless page transitions and a custom dynamic cursor.",
      technologies: ["Next.js", "Framer Motion", "WebGL", "TypeScript"],
      thumbnail: "/assets/projects/lumina-thumbnail.jpeg",
      images: [
        "/assets/projects/lumina-1.jpeg",
        "/assets/projects/lumina-2.jpeg",
      ],
    },
    // More projects will be populated here
  ],
  gallery: [
    {
      id: "gal-1",
      src: IMAGES.hero.profile,
      alt: "Portrait Étudiante",
      title: "Vision & Détermination",
      category: ["Étudiante", "Ambition"],
      aspectRatio: "portrait",
    },
    {
      id: "gal-2",
      src: IMAGES.passions.taekwondo,
      alt: "Taekwondo Session",
      title: "Discipline",
      category: ["Taekwondo"],
      aspectRatio: "square",
    },
    {
      id: "gal-3",
      src: IMAGES.passions.voyage,
      alt: "Voyage Inspiration",
      title: "Découverte",
      category: ["Voyage", "Culture"],
      aspectRatio: "landscape",
    },
    {
      id: "gal-4",
      src: IMAGES.passions.cuisine,
      alt: "Création culinaire",
      title: "L'art de la cuisine",
      category: ["Culture", "Création de contenu"],
      aspectRatio: "tall",
    },
    {
      id: "gal-5",
      src: IMAGES.gallery[0],
      alt: "Moment de lecture",
      title: "Évasion littéraire",
      category: ["Lecture"],
      aspectRatio: "portrait",
    },
    {
      id: "gal-6",
      src: IMAGES.gallery[1],
      alt: "Univers Anime",
      title: "Inspiration Japonaise",
      category: ["Anime", "Culture"],
      aspectRatio: "landscape",
    },
    {
      id: "gal-7",
      src: IMAGES.gallery[2],
      alt: "Setup Création",
      title: "Espace de création",
      category: ["Création de contenu", "Étudiante"],
      aspectRatio: "square",
    },
    {
      id: "gal-8",
      src: IMAGES.gallery[3],
      alt: "Évasion lointaine",
      title: "Horizons nouveaux",
      category: ["Voyage"],
      aspectRatio: "tall",
    },
    {
      id: "gal-9",
      src: IMAGES.gallery[4],
      alt: "Objectifs & Ambition",
      title: "Vers l'avenir",
      category: ["Ambition", "Étudiante"],
      aspectRatio: "portrait",
    },
  ],
};
