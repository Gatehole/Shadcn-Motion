# ShadowSpend Design Guidelines

## Design Approach
**Reference-Based:** Inspired by Stripe's clarity + Coinbase's trust-building + modern crypto platforms (Phantom, Rainbow). Dark theme with monospace typography creates technical credibility while maintaining accessibility for mainstream users.

**Core Principles:**
- Trust through transparency: Clear information hierarchy, no hidden details
- Speed perception: Minimal friction, instant visual feedback
- Technical sophistication: Monospace font reinforces security/crypto authenticity
- Scannable content: Users should grasp value in seconds

---

## Typography

**Font Stack:**
- Primary: JetBrains Mono (all text)
- Fallback: 'Courier New', monospace

**Hierarchy:**
- Hero Headline: text-5xl md:text-7xl, font-bold, leading-tight
- Section Headers: text-3xl md:text-5xl, font-bold
- Subheadings: text-xl md:text-2xl, font-medium
- Body: text-base md:text-lg, font-normal, leading-relaxed
- Captions/Labels: text-sm md:text-base, font-light
- Code/Numbers: text-sm, font-mono (inherent), opacity-90

**Treatment:**
- Letter spacing: tracking-tight for headlines, tracking-normal for body
- Line height: Generous (leading-relaxed) for readability despite monospace

---

## Layout System

**Spacing Scale:** Tailwind units 4, 8, 12, 16, 24, 32
- Component padding: p-8 to p-12
- Section vertical spacing: py-24 md:py-32
- Content gaps: gap-8 to gap-16
- Container: max-w-7xl with px-8

**Grid Strategy:**
- Features: grid-cols-1 md:grid-cols-2 lg:grid-cols-3, gap-8
- How It Works: grid-cols-1 md:grid-cols-5 (5 steps), gap-6
- Pricing: Single responsive table, sticky header on scroll
- Benefits: grid-cols-1 md:grid-cols-2 lg:grid-cols-4, gap-6

---

## Component Library

**Navigation:**
- Sticky header, backdrop-blur-xl, border-b border-white/10
- Logo left, CTA buttons right
- Mobile: hamburger menu with slide-in overlay

**Hero Section:**
- Full-width container with large background image (abstract crypto/security visual - circuits, encrypted data patterns, dark gradients)
- Centered content with max-w-4xl
- Headline + Subheadline + dual CTA buttons
- Key value statements below in 3-column grid (icons + text)
- Buttons on image: backdrop-blur-md, bg-white/10, border border-white/20

**Feature Cards:**
- shadcn/ui Card component
- Icon top (lucide-react icons), title, description
- Subtle border: border-white/10
- Hover: border-white/20 transition

**How It Works:**
- 5-step horizontal flow (desktop), vertical stack (mobile)
- Numbered indicators (large, bold numbers)
- Step cards with connector lines between them
- Icons for each step

**Pricing Table:**
- shadcn/ui Table component
- Sticky header row
- Highlighted "Verified" column with subtle bg-white/5
- Mobile: cards instead of table rows

**CTA Sections:**
- Full-width with py-24
- Centered headline + dual buttons
- Optional: background gradient overlay

**FAQ:**
- shadcn/ui Accordion component
- 3 questions expanded by default
- Minimal styling, focus on readability

**Footer:**
- Multi-column layout: Logo/tagline, Quick Links, Legal, Newsletter signup
- Social icons, copyright
- border-t border-white/10

---

## Images

**Hero Background:**
- Large, high-quality abstract visual
- Suggestions: Encrypted data streams, circuit board patterns in dark blue/purple hues, abstract crypto network visualization
- Treatment: opacity-30 to opacity-50, blend with black background
- Position: background, center cover

**Feature Section:**
- Optional: Small illustrative icons for each feature (card, lock, globe symbols)
- Use lucide-react icon library, size-12 to size-16

**How It Works:**
- Icon-based step indicators (no photos needed)
- Consider: visual flow diagram/arrow connectors between steps

---

## Animations

**Minimal, Purposeful:**
- Framer Motion fade-in on scroll for sections
- Card hover: subtle scale (1.02) + border glow
- Button hover: handled by shadcn/ui default states
- Navigation: smooth slide-in for mobile menu
- Avoid: excessive parallax, floating elements, distracting effects

---

## Accessibility

- Maintain 4.5:1 contrast ratio (white on black exceeds this)
- Focus states: ring-2 ring-white/50
- Keyboard navigation for all interactive elements
- ARIA labels for icon-only buttons
- Screen reader-friendly table headers

---

## Production Notes

- Responsive breakpoints: mobile-first, md: (768px), lg: (1024px), xl: (1280px)
- Performance: Lazy load below-fold images, optimize hero background
- SEO: Semantic HTML (header, main, section, footer), meta descriptions, proper heading hierarchy
- shadcn/ui components: Button, Card, Table, Accordion, Sheet (mobile nav)