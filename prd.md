# Product Requirement Document (PRD): AI Collective Gwalior Chapter Website

## 1. Executive Summary
The AI Collective Gwalior Chapter Website is a high-end, multi-page platform designed to represent the Gwalior chapter of the AI Collective (inspired by the official [aicollective.com](https://www.aicollective.com/)). The site's user interface will adopt Apple's **Liquid Glass** design system (from WWDC 2025/2026), combining refraction, tactile depth, and glassmorphism. It aims to achieve an Awwwards-worthy standard through fluid animations, scroll-driven micro-interactions, custom SVG noise filters, and a sleek dark theme.

To create a unique regional identity, the design will integrate elements of Gwalior's rich cultural heritage—its iconic fort's blue ceramic tiles, stone lattice geometry, and musical legacy as the UNESCO "City of Music"—translated into a clean, futuristic tech aesthetic.

---

## 2. Technical Stack
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (Strict Type Safety)
- **Styling:** Tailwind CSS v4, Vanilla CSS/CSS Modules for specific refraction properties
- **Animations:** Framer Motion (for smooth micro-interactions, page transitions, and cursor-tracking highlights)
- **Icons:** Lucide React (configured with thin stroke widths: `strokeWidth={1}` or `strokeWidth={1.2}`)
- **Assets:** SVG vector shapes, dynamic canvas backgrounds, no emojis or heavy image placeholders.

---

## 3. Visual & Aesthetic Architecture

### A. Color Palette
The colors are inspired by a combination of the official AI Collective brand, Apple's glass finishes, and Gwalior’s heritage:
- **Base Background:** Deep Space Black (`#000000`) and Dark Obsidian (`#080808`).
- **Primary Text:** Crisp Ice White (`#f5f5f7`) and Muted Platinum (`#a1a1a6`).
- **AI Collective Accent:** Radiant Ember Orange (`#ff6600` / `#f97316`) representing innovation and energy.
- **Gwalior Heritage Accent:** Gwalior Fort Cerulean Blue (`#0052ff` / `#00d4ff`) representing the historic blue glazed ceramic tiles of Man Mandir Palace.
- **Glass Refraction Gradients:** Semi-transparent iridescent gradients (Orange to Blue transitions) blurred under glass containers.

### B. Apple Liquid Glass Specifications
To move beyond standard static glassmorphic designs, the website will employ:
1. **Real-time Refraction (SVG Filters):** Use `<feDisplacementMap>` and `<feTurbulence>` to slightly warp background grids and text behind floating glass panels.
2. **Tactile Depth Borders:** Double borders where the top/left edge has a light sheen (`rgba(255,255,255,0.15)`) and the bottom/right edge has a dark shadow border (`rgba(0,0,0,0.4)`).
3. **Cursor-Tracking Specular Highlight:** Custom mouse-move effect that dynamically repositions a radial specular light gradient over glass elements.
4. **Frosted Film Grain:** An animated SVG noise overlay pattern inside the glass elements to give a physical, premium feel.

### C. Gwalior Cultural Integrations (Tech-Modernized)
- **The Ceramic Blue Tile Grid:** Decorative background grids utilizing the signature turquoise and cobalt blue shades from Gwalior Fort, arranged as glowing digital circuits or grid points.
- **City of Music Waveforms:** Thin, interactive musical waveforms (representing Tansen's ragas and the Gwalior Gharana) that act as separator borders or react subtly to hover events.
- **Jali (Lattice) Vectors:** Thin 1px vector lines derived from Gwalior's stone carved lattices, serving as futuristic abstract backdrops.

---

## 4. Site Structure & Pages

The site will be structured as a multipager using Next.js App Router:

### 1. Home Page (`/`)
- **Hero Section:** Large kinetic typography, dynamic liquid-glass floating shapes, a subtle background canvas simulating music-raga waveforms, and a primary call-to-action to join the chapter.
- **Core Pillars (What We Do):** Three refractive glass cards showcasing *Education, Community, and Build/Research*.
- **The Gwalior Connection:** An immersive scroll section showcasing how AI intersects with local craftsmanship, music heritage, and tech talent.
- **Testimonial Slider:** Refractive glass cards displaying quotes from initial members and advisors.

### 2. Events Page (`/events`)
- **Featured Event Banner:** Highlighting the next local meetup or hackathon in Gwalior.
- **Event Timeline:** A vertical interactive line displaying past and upcoming workshops, panel discussions, and AI showcases.
- **Interactive Registration Modal:** Sleek liquid-glass popup containing the RSVPs.

### 3. About & Chapter Page (`/about`)
- **Mission Statement:** Building the human layer for the AI era in Tier-2/3 India.
- **Chapter Leadership & Advisory:** Highlighting organizers, mentors, and local partners using interactive card hovers.
- **UNESCO City of Music Feature:** Explaining the connection between classical music improvisation rules and modern generative AI architectures.

### 4. Join / Contact Page (`/join`)
- **Interactive Form:** Glass-styled input fields with active floating labels and smooth validation states.
- **FAQ Section:** Collapsible accordion tabs designed as thin-bordered glass panes.

---

## 5. UI Guidelines & Quality Standards
- **No Emojis:** All contextual cues must use Lucide icons with stroke width set to `1` or `1.2`.
- **Type Hierarchy:** System-sans font pairing (Apple's San Francisco inspired fonts like Inter, Outfit, or Geist) with large font sizes and light weights (e.g. 100, 200, 300).
- **Responsive Layout:** Adaptive layout maintaining the glassmorphic refraction aesthetics on mobile devices without lagging.
- **SEO & MX (Machine Experience):** Micro-data tags and structured JSON-ld schemas to ensure high readability for search engines and AI agents.
