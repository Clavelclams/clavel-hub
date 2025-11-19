// Type pour le profil personnel
export interface Profile {
  name: string;
  title: string;
  bio: string;
  avatar?: string;
  location?: string;
}

// Type pour un rôle/organisation
export interface Role {
  id: string;
  name: string;
  shortName: string;
  description: string;
  position?: string;
  period?: string;
  logo?: string;
  color?: string;
  link?: string;
}

// Type pour un projet
export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image?: string;
  link?: string;
  github?: string;
  date?: string;
  category?: string;
  roleId?: string; // Lien avec un rôle si applicable
}

// Type pour l'expérience professionnelle
export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  technologies?: string[];
}

// Type pour la formation
export interface Education {
  id: string;
  degree: string;
  school: string;
  period: string;
  description?: string;
}

// Type pour un lien de contact/réseau social
export interface ContactLink {
  id: string;
  label: string;
  url: string;
  icon?: string;
  type: 'email' | 'phone' | 'linkedin' | 'github' | 'twitter' | 'website' | 'other';
}

// Type pour une compétence
export interface Skill {
  name: string;
  category: string;
  level?: number; // 1-5
}
