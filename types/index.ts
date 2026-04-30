export type AccentColor = "yellow" | "purple" | "green" | "red" | "blue";
export type Size = "xs" | "sm" | "md" | "lg" | "xl";
export type Variant = "primary" | "secondary" | "ghost" | "outline";

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  accent: AccentColor;
  href: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar?: string;
}

export interface Stat {
  value: string;
  label: string;
  accent?: AccentColor;
}
