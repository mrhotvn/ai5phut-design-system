# AI 5 Phút — Design System

**Style reference:** ClickUp-inspired dark SaaS — bold typography, vibrant accents, clean layouts.

---

## Quick Reference

### Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `accent-yellow` | `#f5c518` | CTA buttons, highlights, primary accent |
| `accent-purple` | `#7c3aed` | Features, secondary accent |
| `accent-green` | `#10b981` | Success, status, positive |
| `accent-red` | `#c41212` | Problems, warnings, emphasis |
| `accent-blue` | `#3b82f6` | Info, training |
| `bg-primary` | `#0a0a0a` | Main background |
| `bg-secondary` | `#111111` | Alternate sections |
| `bg-card` | `#1a1a1a` | Cards, panels |
| `border` | `#2a2a2a` | Default borders |
| `text-primary` | `#ffffff` | Main text |
| `text-secondary` | `#a0a0a0` | Descriptions |
| `text-muted` | `#666666` | Captions, meta |

### Typography
- **Display/Heading:** Space Grotesk, Bold (700)
- **Body:** Inter, Regular (400) / Medium (500) / Semibold (600)
- **Gradient text classes:** `.gradient-text-yellow` `.gradient-text-purple` `.gradient-text-multi`

### Components
- `components/ui/button.tsx` — variants: primary, secondary, ghost, outline
- `components/ui/badge.tsx` — accent: yellow, purple, green, red, blue
- `components/ui/card.tsx` — hover glow support
- `components/ui/input.tsx` — with label, hint, error states
- `components/ui/stat-card.tsx` — animated metric display
- `components/ui/section.tsx` — Section, SectionHeader, Divider

### Layout
- Max width: `1200px`
- Container padding: `24px`
- Section padding desktop: `80–96px`
- Section padding mobile: `48px`
- Navbar: `components/layout/navbar.tsx`
- Footer: `components/layout/footer.tsx`

### Animation (Framer Motion)
- All sections: `whileInView` + `viewport={{ once: true }}`
- Entrance: `{ opacity: 0, y: 24 }` → `{ opacity: 1, y: 0 }`, duration: `0.5s`
- Stagger delay: `0.1s` per item

### Routes
- `/` — Landing page
- `/design-system` — Component showcase

### Tokens file
- `lib/tokens.ts` — All design tokens as TypeScript constants
