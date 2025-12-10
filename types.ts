import { LucideIcon } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  size?: 'normal' | 'large' | 'tall'; // For grid variation
}

export interface NavItem {
  label: string;
  href: string;
}