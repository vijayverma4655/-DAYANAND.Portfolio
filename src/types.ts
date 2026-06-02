/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface StatItem {
  label: string;
  value: string;
  suffix?: string;
  description: string;
}

export interface AboutInfo {
  fullName: string;
  title: string;
  tagline: string;
  bio: string;
  longBio: string;
  location: string;
  email: string;
  phone?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  twitterUrl?: string;
  instagramUrl?: string;
  whatsappUrl?: string;
  stats: StatItem[];
  imageUrl: string;
}

export interface SkillItem {
  name: string;
  level: number; // 0 to 100
  yearsOfExp: number;
}

export interface SkillCategory {
  id: string;
  categoryName: string;
  description: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  duration: string; // e.g. "Jun 2024 - Present"
  isCurrent: boolean;
  description: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  institutionUrl?: string;
  location: string;
  duration: string; // e.g. "2020 - 2024"
  grade?: string;
  relevantCoursework?: string[];
  achievements?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  details: string;
  category: string;
  image: string;
  video?: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}
