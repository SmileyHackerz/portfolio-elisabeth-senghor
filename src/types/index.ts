export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  handle?: string;
  followers?: string;
}

export interface PersonalInfo {
  firstName: string;
  lastName: string;
  fullName: string;
  role: string;
  email: string;
  phone: string;
  whatsapp: string;
  location: string;
  bio: string;
  socials: SocialLink[];
}

export interface ProjectData {
  id: string;
  title: string;
  client?: string;
  category: string;
  year: string;
  description: string;
  technologies: string[];
  thumbnail: string;
  images: string[];
  link?: string;
}

export interface ServiceData {
  id: string;
  title: string;
  description: string;
  features: string[];
}

export interface IdentityTrait {
  id: string;
  title: string;
  description: string;
  number: string;
}

export interface PassionData {
  id: string;
  title: string;
  description?: string;
  image?: string;
  size?: 'small' | 'medium' | 'large';
}

export type GalleryCategory = 
  | 'All'
  | 'Étudiante'
  | 'Ambition'
  | 'Lecture'
  | 'Anime'
  | 'Taekwondo'
  | 'Création de contenu'
  | 'Voyage'
  | 'Culture';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title?: string;
  category: GalleryCategory[];
  aspectRatio: 'square' | 'portrait' | 'landscape' | 'tall';
}

export interface PortfolioData {
  seo: {
    title: string;
    description: string;
  };
  personal: PersonalInfo;
  identity: IdentityTrait[];
  passions: PassionData[];
  services: ServiceData[];
  projects: ProjectData[];
  gallery: GalleryItem[];
}
