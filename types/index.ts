import { LucideIcon } from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon?: LucideIcon | null;
  isActive?: boolean;
}

export interface BreadcrumbItem {
  title: string;
  href: string;
}

export interface ProjectModel {
  id: number;
  title: string;
  show_description?: string | null;
  long_description?: string | null;
  cover: string;
  gallery?: string[] | [];
  technologies?: string[] | [];
  owner_info?: OwnerInfo | null;
  link?: string | null;
  realised_at?: string | null;
}

export interface OwnerInfo {
  id: number;
  name: string;
  phone?: string;
  email?: string;
  address?: string;
  website?: string;
}
