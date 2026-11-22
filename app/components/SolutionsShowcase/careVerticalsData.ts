import {
  Building2,
  Video,
  Home as HomeIcon,
  Heart,
  Sparkles,
} from "lucide-react";
import { CareVerticalItem } from "./types";

/**
 * Modular configuration array for Physiophy's core care verticals and modes.
 * 
 * Brand Guideline: Keep 'Physiophy' brand spelling consistent across copy.
 * 
 * Adding / Updating the 5th Vertical:
 * Once the client confirms the name and details for the pending vertical, simply
 * update the fields for `upcoming-vertical` (e.g., change `title`, `description`,
 * and set `isUpcoming: false`).
 */
export const defaultCareVerticals: CareVerticalItem[] = [
  {
    id: "physiotherapy-branches",
    title: "Physiotherapy (2 Branches)",
    subtitle: "Clinic-Based Care",
    description:
      "Advanced in-clinic physiotherapy across two central Nagpur branches, equipped with state-of-the-art modalities and specialized rehabilitation experts.",
    icon: Building2,
    badge: {
      text: "2 Branches Active",
      variant: "purple",
    },
    tag: "In-Clinic Therapy",
    highlights: [
      "Dharampeth & Ramdaspeth",
      "Advanced Modalities & Equipment",
      "Dedicated 1-on-1 Sessions",
    ],
    href: "#bookappoitment",
    actionText: "Book Clinic Visit",
    isUpcoming: false,
    active: true,
    theme: {
      primaryColor: "#6c68dd",
      iconBgClass: "bg-[#f0f0ff] text-[#6c68dd]",
      ringClass: "ring-[#dcdaff]",
      badgeClass: "bg-[#f0f0ff] text-[#6c68dd] border-[#dcdaff]",
      buttonHoverClass: "hover:bg-[#6c68dd] hover:text-white",
    },
  },
  {
    id: "tele-rehab",
    title: "Tele-rehab by Physiophy",
    subtitle: "Virtual Care",
    description:
      "Remote, digital rehabilitation sessions conducted via interactive live video consultations, custom home exercise prescriptions, and weekly progress tracking.",
    icon: Video,
    badge: {
      text: "Remote Rehab",
      variant: "teal",
    },
    tag: "Digital Sessions",
    highlights: [
      "Live 1-on-1 Consultations",
      "Guided Video Exercise Routines",
      "Anywhere, Flexible Scheduling",
    ],
    href: "#bookappoitment",
    actionText: "Start Tele-rehab",
    isUpcoming: false,
    active: true,
    theme: {
      primaryColor: "#0284c7",
      iconBgClass: "bg-[#f0f9ff] text-[#0284c7]",
      ringClass: "ring-[#bae6fd]",
      badgeClass: "bg-[#f0f9ff] text-[#0284c7] border-[#bae6fd]",
      buttonHoverClass: "hover:bg-[#0284c7] hover:text-white",
    },
  },
  {
    id: "home-visits",
    title: "Home Visits by Physiophy",
    subtitle: "Doorstep Care",
    description:
      "Personalized, compassionate physiotherapy delivered directly to your doorstep. Ideal for post-operative recovery, senior mobility care, and acute pain management.",
    icon: HomeIcon,
    badge: {
      text: "At-Home Service",
      variant: "green",
    },
    tag: "Doorstep Visits",
    highlights: [
      "Verified Senior Therapists",
      "Portable Clinical Equipment",
      "Citywide Nagpur Coverage",
    ],
    href: "#home-visit",
    actionText: "Request Home Visit",
    isUpcoming: false,
    active: true,
    theme: {
      primaryColor: "#16a34a",
      iconBgClass: "bg-[#f0fdf4] text-[#16a34a]",
      ringClass: "ring-[#bbf7d0]",
      badgeClass: "bg-[#f0fdf4] text-[#16a34a] border-[#bbf7d0]",
      buttonHoverClass: "hover:bg-[#16a34a] hover:text-white",
    },
  },
  {
    id: "her-health",
    title: "Her Health by Physiophy",
    subtitle: "Women's Wellness",
    description:
      "A dedicated clinical vertical focused on women's physical health, addressing prenatal and postnatal rehabilitation, pelvic floor wellness, and orthopedic care.",
    icon: Heart,
    badge: {
      text: "Women's Health",
      variant: "pink",
    },
    tag: "Specialized Vertical",
    highlights: [
      "Prenatal & Postnatal Rehab",
      "Pelvic Floor Conditioning",
      "Empathetic Female Specialists",
    ],
    href: "#bookappoitment",
    actionText: "Explore Her Health",
    isUpcoming: false,
    active: true,
    theme: {
      primaryColor: "#e11d48",
      iconBgClass: "bg-[#fff1f2] text-[#e11d48]",
      ringClass: "ring-[#fecdd3]",
      badgeClass: "bg-[#fff1f2] text-[#e11d48] border-[#fecdd3]",
      buttonHoverClass: "hover:bg-[#e11d48] hover:text-white",
    },
  },
  {
    /* =========================================================================
       5TH VERTICAL SLOT: PLACEHOLDER / UPCOMING VERTICAL
       To activate when confirmed by client:
       1. Change title to the confirmed vertical (e.g. "Sports Rehab by Physiophy")
       2. Update subtitle & description
       3. Change isUpcoming to false
       ========================================================================= */
    id: "upcoming-vertical",
    title: "New Vertical by Physiophy",
    subtitle: "Upcoming Mode",
    description:
      "Expanding our specialized care ecosystem. A new clinical vertical tailored to community recovery needs is currently in preparation.",
    icon: Sparkles,
    badge: {
      text: "Coming Soon",
      variant: "amber",
    },
    tag: "Upcoming Slot",
    highlights: [
      "Client Confirmation Pending",
      "Specialized Care Program",
      "Launching Soon",
    ],
    href: "#contact",
    actionText: "Inquire Early",
    isUpcoming: true,
    active: true,
    theme: {
      primaryColor: "#9333ea",
      iconBgClass: "bg-[#faf5ff] text-[#9333ea]",
      ringClass: "ring-[#e9d5ff]",
      badgeClass: "bg-[#faf5ff] text-[#9333ea] border-[#e9d5ff]",
      buttonHoverClass: "hover:bg-[#9333ea] hover:text-white",
    },
  },
];
