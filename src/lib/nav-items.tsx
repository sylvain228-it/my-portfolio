import { BookOpen } from "lucide-react";
import type { NavItem } from "../../types";

export const appMainNavItems: NavItem[] = [
  {
    title: "Accueil",
    href: "/",
    icon: null,
  },
  {
    title: "Services",
    href: "/services",
    icon: null,
  },
  {
    title: "Projets",
    href: "/projects",
    icon: null,
  },
  {
    title: "Blog",
    href: "/blog",
    icon: null,
  },
  {
    title: "Contact",
    href: "/contact",
    icon: null,
  },
];

export const appFooterNavItems: NavItem[] = [
  {
    title: "Documentation",
    href: "#",
    icon: BookOpen,
  },
];
