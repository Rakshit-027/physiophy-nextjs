---
name: shadcn
description: >-
  Use this skill whenever adding, configuring, or modifying shadcn/ui components,
  designing UI elements with shadcn primitives, or integrating Tailwind CSS utilities
  like cn() in this Next.js project.
---

# shadcn/ui Skill for Physiophy

This skill provides comprehensive instructions for installing, configuring, and using **shadcn/ui** components within the Physiophy Next.js (App Router, Tailwind CSS v4, TypeScript) project.

---

## 1. Project Configuration & Structure

- **Framework:** Next.js 16+ (App Router)
- **Tailwind Version:** Tailwind CSS v4
- **Path Alias:** `@/*` maps to `./*`
- **Helper Utilities:** `@/lib/utils` exports `cn(...inputs: ClassValue[])`
- **UI Components Location:** `app/components/ui/` (or `components/ui/`)
- **Config File:** `components.json`

---

## 2. Brand Design Tokens & Guidelines

When adding or styling shadcn components in Physiophy:
- **Primary Brand Purple:** `#6c68dd` (Hover: `#5a56cc`, Light background: `#f0f0ff`, Border: `#dcdaff`)
- **Accent Green:** `#22c55e` (Hover: `#16a34a`)
- **Backgrounds:** Retain `bg-inherit` on main container sections so the background texture (`bg7.jpg`) remains visible. Use `bg-white/95 backdrop-blur-sm` for elevated cards, dialogs, sheets, or popovers.
- **Typography:** Poppins font family, clean tracking.
- **Icons:** `lucide-react` icons (matching the existing project icon set).

---

## 3. Adding New shadcn Components

To add a new shadcn component (e.g., button, dialog, accordion, tabs, sheet, tooltip):

```bash
cd d:\phyiophy-website\physiophy-nextjs
npx shadcn@latest add <component-name>
```

Examples:
```bash
npx shadcn@latest add button
npx shadcn@latest add dialog
npx shadcn@latest add accordion
npx shadcn@latest add tabs
npx shadcn@latest add sheet
```

---

## 4. Using the `cn()` Helper

Always merge conditional classes using `cn()`:

```tsx
import { cn } from "@/lib/utils";

export function CustomCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("p-6 rounded-3xl bg-white/95 border border-[#dcdaff] shadow-sm", className)}>
      {children}
    </div>
  );
}
```

---

## 5. Verification Checklist

Whenever adding or updating shadcn components:
1. Ensure TypeScript builds cleanly:
   ```bash
   cd d:\phyiophy-website\physiophy-nextjs; npx tsc --noEmit
   ```
2. Verify component imports match `@/components/ui/<component>` or `@/app/components/ui/<component>`.
3. Ensure client-side interactivity components (dialog, accordion, dropdown, tabs) include `"use client";` at the top of the file when needed.
