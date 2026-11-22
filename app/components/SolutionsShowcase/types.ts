import { LucideIcon } from "lucide-react";

export interface CoreServiceItem {
  id: string;
  title: string;
  location: string;
  description: string;
  image: string;
  icon: LucideIcon;
  badge: string;
  href: string;
  actionLabel: string;
}

export interface TreatedCondition {
  name: string;
  slug: string;
  desc: string;
  overview?: string;
  symptoms?: string[];
  causes?: string[];
  treatments?: string[];
  recoveryTimeline?: string;
  whoItAffects?: string;
}

export interface ClinicalSpecialityItem {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription?: string;
  conditions: TreatedCondition[];
  icon: LucideIcon;
  badge: string;
  accentColor: string;
  iconBgClass: string;
  ringClass: string;
  heroImage?: string;
}

export interface SpecializedTherapyItem {
  name: string;
  desc: string;
  badge?: string;
}

export interface VerticalBrandItem {
  id: string;
  brandName: string;
  byline: string;
  category: string;
  summary: string;
  image: string;
  tags: string[];
  icon: LucideIcon;
  theme: {
    primaryColor: string;
    gradientFrom: string;
    gradientTo: string;
    badgeBg: string;
    badgeText: string;
    badgeBorder: string;
    accentGlow: string;
  };
  modalDetails: {
    heading: string;
    description: string;
    keyPrograms: string[];
    idealFor: string[];
    benefits: string[];
  };
  bookHref: string;
}

export interface CareVerticalItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  badge?: {
    text: string;
    variant?: string;
  };
  tag?: string;
  highlights?: string[];
  href?: string;
  actionText?: string;
  onSelect?: () => void;
  isUpcoming?: boolean;
  active?: boolean;
  theme: {
    primaryColor: string;
    iconBgClass: string;
    ringClass: string;
    badgeClass: string;
    buttonHoverClass: string;
  };
}

export interface ShowcaseFlowProps {
  className?: string;
}
