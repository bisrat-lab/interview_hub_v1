# Design System - "Code Canvas"

## Overview

Interview Hub features a refined, editorial-inspired design system that combines sophistication with developer-tool precision. This document outlines the comprehensive design system implemented across the platform.

---

## Design Philosophy

**Aesthetic Direction:** Neo-Professional Developer Platform

- **Tone:** Sophisticated, editorial-inspired with developer-tool precision
- **Typography:** DM Sans (display/headings) + IBM Plex Sans (body text)
- **Color Palette:** Sophisticated emerald/cyan with electric blue accents
- **Motion:** Purposeful, choreographed animations with staggered reveals
- **Visual Language:** Code patterns, glassmorphism, subtle noise textures

---

## Typography

### Font Families

```css
/* Display & Headings */
font-family: 'DM Sans', sans-serif;

/* Body Text */
font-family: 'IBM Plex Sans', sans-serif;

/* Monospace (Code) */
font-family: 'IBM Plex Mono', 'Fira Code', monospace;
```

### Type Scale

- **H1 Display:** `clamp(2.5rem, 5vw, 4.5rem)` - 800 weight, -4% letter spacing
- **H2 Heading:** `clamp(2rem, 4vw, 3.5rem)` - 700 weight, -2% letter spacing
- **H3 Subheading:** `clamp(1.5rem, 3vw, 2.5rem)` - 600 weight, -2% letter spacing
- **Body:** 16px (1rem) - 400 weight, 1.6 line height
- **Large:** 20px (1.25rem) - 400 weight
- **Small:** 14px (0.875rem) - 400 weight

### Utility Classes

```html
<h1 className="text-display">Display Text</h1>
<h2 className="text-heading">Heading Text</h2>
<p className="text-body">Body Text</p>
<code className="text-mono">Monospace Text</code>
<span className="gradient-text">Gradient Text Effect</span>
```

---

## Color System

### Light Mode

```css
--foreground: 222 47% 11%;       /* Dark slate for text */
--background: 0 0% 100%;          /* Pure white */
--primary: 174 72% 48%;           /* Emerald/Teal */
--secondary: 217 91% 60%;         /* Electric Blue */
--accent: 187 85% 53%;            /* Cyan */
--muted: 210 40% 96%;             /* Light gray */
--border: 214 32% 91%;            /* Soft border */
```

### Dark Mode

```css
--foreground: 210 40% 98%;        /* Near white */
--background: 222 47% 11%;        /* Deep slate */
--primary: 174 72% 48%;           /* Emerald/Teal */
--secondary: 217 91% 60%;         /* Electric Blue */
--accent: 187 85% 53%;            /* Cyan */
--muted: 217 19% 18%;             /* Dark gray */
--border: 217 19% 22%;            /* Subtle border */
```

### Gradients

```css
/* Primary Gradient */
--gradient-primary: linear-gradient(135deg, #10b981 0%, #14b8a6 50%, #06b6d4 100%);

/* Secondary Gradient */
--gradient-secondary: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);

/* Accent Gradient */
--gradient-accent: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%);

/* Subtle Background */
--gradient-subtle: linear-gradient(180deg, rgba(16, 185, 129, 0.05) 0%, transparent 100%);
```

### Usage

```html
<!-- Gradient Background -->
<div className="gradient-primary">...</div>

<!-- Gradient Text -->
<span className="gradient-text">Text with gradient</span>

<!-- Surface Elevations -->
<div className="surface-1">Subtle elevation</div>
<div className="surface-2">Medium elevation</div>
<div className="surface-3">High elevation</div>
```

---

## Spacing System

Uses Tailwind's default spacing scale with 0.25rem (4px) increments:

- `p-1` → 4px
- `p-2` → 8px
- `p-4` → 16px
- `p-6` → 24px
- `p-8` → 32px
- `p-12` → 48px
- `p-16` → 64px

**Recommended spacing:**
- Card padding: `p-6` or `p-8`
- Section padding: `py-24` (top/bottom)
- Container max-width: `max-w-7xl`
- Grid gaps: `gap-6` to `gap-12`

---

## Border Radius

```css
--radius: 0.75rem; /* 12px */
```

**Common values:**
- Buttons: `rounded-full` (pill shape)
- Cards: `rounded-2xl` (16px)
- Inputs: `rounded-xl` (12px)
- Small elements: `rounded-lg` (8px)

---

## Shadows & Elevation

```css
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1);
--shadow-2xl: 0 25px 50px -12px rgb(0 0 0 / 0.25);
--shadow-glow: 0 0 20px rgba(16, 185, 129, 0.3);
```

**Usage:**
```html
<div className="shadow-lg">Card with shadow</div>
<div className="glow">Element with glow effect</div>
```

---

## Components

### Buttons

**Primary Button:**
```html
<Button className="gradient-primary text-white rounded-full px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
  Get Started
</Button>
```

**Secondary Button:**
```html
<Button variant="outline" className="rounded-full px-8 py-6 text-base font-semibold border-2 hover:bg-muted transition-all duration-300">
  Learn More
</Button>
```

**Icon Button:**
```html
<Button size="icon" className="rounded-xl bg-primary/10 text-primary hover:bg-primary/20">
  <Icon className="w-5 h-5" />
</Button>
```

### Cards

**Standard Card:**
```html
<Card className="bg-card border-2 border-border hover:border-primary/50 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
  <CardContent className="p-6 space-y-4">
    <!-- Card content -->
  </CardContent>
</Card>
```

**Glass Card:**
```html
<div className="glass rounded-3xl p-8 backdrop-blur-xl border-2 border-border/50 shadow-2xl">
  <!-- Content -->
</div>
```

**Angled Card (Distinctive):**
```html
<div className="angled-card bg-card rounded-2xl p-6">
  <!-- Content with angled bottom-right corner -->
</div>
```

### Badges

```html
<!-- Primary Badge -->
<span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
  JavaScript
</span>

<!-- Secondary Badge -->
<span className="px-3 py-1 rounded-full text-xs font-medium bg-secondary/10 text-secondary border border-secondary/20">
  Technical
</span>

<!-- Accent Badge -->
<span className="px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20">
  Medium
</span>
```

---

## Special Effects

### Glass Morphism

```html
<div className="glass">
  <!-- Frosted glass effect with blur and transparency -->
</div>
```

### Noise Overlay

```html
<div className="noise-overlay">
  <!-- Adds subtle texture overlay -->
</div>
```

### Code Pattern Background

```html
<div className="code-pattern opacity-30">
  <!-- Grid pattern background inspired by code editors -->
</div>
```

### Glow Effect

```html
<div className="glow">
  <!-- Adds soft glow around element -->
</div>
```

---

## Animations

### Built-in Animations

```css
.animate-fade-in          /* Fade in */
.animate-fade-in-up       /* Fade in + slide up */
.animate-fade-in-down     /* Fade in + slide down */
.animate-slide-in-left    /* Slide in from left */
.animate-slide-in-right   /* Slide in from right */
.animate-scale-in         /* Scale up + fade in */
.animate-float            /* Continuous floating */
.animate-shimmer          /* Shimmer effect */
.animate-rotate-slow      /* Slow rotation */
```

### Animation Delays

```css
.delay-100  /* 100ms */
.delay-200  /* 200ms */
.delay-300  /* 300ms */
.delay-400  /* 400ms */
.delay-500  /* 500ms */
.delay-600  /* 600ms */
```

### Usage Example

```html
<div className="animate-fade-in-up delay-200">
  <!-- Fades in and slides up with 200ms delay -->
</div>
```

---

## Layout Patterns

### Hero Section (Split Layout)

```html
<section className="relative overflow-hidden">
  <div className="absolute inset-0 code-pattern opacity-50" />
  <div className="absolute inset-0 noise-overlay" />
  <div className="absolute top-20 right-10 w-96 h-96 gradient-primary rounded-full blur-3xl opacity-20 animate-float" />

  <div className="container max-w-7xl mx-auto px-4 py-24">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <!-- Left: Content -->
      <div className="space-y-8">
        <h1 className="text-display gradient-text">...</h1>
        <p className="text-xl text-muted-foreground">...</p>
      </div>

      <!-- Right: Visual -->
      <div className="glass rounded-3xl p-8">...</div>
    </div>
  </div>
</section>
```

### Feature Grid

```html
<section className="py-24 surface-1">
  <div className="container max-w-7xl mx-auto px-4">
    <div className="text-center mb-16">
      <h2 className="text-heading">
        Title <span className="gradient-text">Gradient</span>
      </h2>
      <p className="text-lg text-muted-foreground">Subtitle</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <!-- Feature cards -->
    </div>
  </div>
</section>
```

### Card Grid with Hover Effects

```html
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <Card className="bg-card hover:bg-accent/5 border-2 border-border hover:border-primary/50 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
    <CardContent className="p-6">...</CardContent>
  </Card>
</div>
```

---

## Responsive Design

### Breakpoints (Tailwind)

```css
sm: 640px   /* Small devices */
md: 768px   /* Medium devices */
lg: 1024px  /* Large devices */
xl: 1280px  /* Extra large */
2xl: 1536px /* 2X large */
```

### Common Patterns

```html
<!-- Responsive Grid -->
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

<!-- Responsive Text -->
<h1 className="text-3xl md:text-4xl lg:text-5xl">

<!-- Responsive Spacing -->
<div className="px-4 md:px-6 lg:px-8 py-12 md:py-16 lg:py-24">

<!-- Responsive Flex -->
<div className="flex flex-col sm:flex-row gap-4">
```

---

## Accessibility

### Focus States

All interactive elements have visible focus states:
```css
:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}
```

### Color Contrast

- Light mode text on backgrounds: AAA (7:1+)
- Dark mode text on backgrounds: AAA (7:1+)
- All interactive elements meet WCAG 2.1 Level AAA

### Semantic HTML

- Use proper heading hierarchy (h1 → h2 → h3)
- Include ARIA labels where needed
- Ensure keyboard navigation works

---

## Dark Mode

Dark mode is automatic based on system preference. Toggle class:

```html
<html class="dark">
```

All colors automatically adapt using CSS variables. No additional classes needed on individual elements.

---

## Best Practices

### Do's

✅ Use semantic color tokens (primary, secondary, accent)
✅ Maintain consistent spacing using Tailwind scale
✅ Add animations with delays for staggered effects
✅ Use glassmorphism for floating elements
✅ Apply gradient text for emphasis
✅ Include hover states on interactive elements

### Don'ts

❌ Don't use arbitrary color values
❌ Don't mix spacing scales
❌ Don't overuse animations (keep it subtle)
❌ Don't forget dark mode styling
❌ Don't skip accessibility features

---

## Component Library

All components follow this design system:

- **Button:** `/components/ui/button.tsx`
- **Card:** `/components/ui/card.tsx`
- **Input:** `/components/ui/input.tsx`
- **Badge:** Custom classes (see Badges section)

---

## Future Enhancements

Potential additions to the design system:

1. **Data Visualization:** Chart color palette
2. **Illustration Style:** Custom SVG illustrations
3. **Icon System:** Consistent icon sizing/style
4. **Motion Presets:** Advanced animation sequences
5. **Micro-interactions:** Button ripples, input feedback

---

## Support

For questions about the design system:
- Review this documentation
- Check `app/globals.css` for implementation
- See landing page (`app/(root)/page.tsx`) for examples
- Refer to auth pages for glassmorphism usage

**Last Updated:** March 2026
**Version:** 1.0.0
