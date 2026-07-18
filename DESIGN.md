---
name: Ecological Intelligence System
colors:
  surface: '#f9f9ff'
  surface-dim: '#d3daef'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f3ff'
  surface-container: '#e9edff'
  surface-container-high: '#e1e8fd'
  surface-container-highest: '#dce2f7'
  on-surface: '#141b2b'
  on-surface-variant: '#3f4941'
  inverse-surface: '#293040'
  inverse-on-surface: '#edf0ff'
  outline: '#6f7a70'
  outline-variant: '#becabe'
  surface-tint: '#006d3d'
  primary: '#006a3b'
  on-primary: '#ffffff'
  primary-container: '#268451'
  on-primary-container: '#f6fff4'
  inverse-primary: '#7ed99e'
  secondary: '#2b6a45'
  on-secondary: '#ffffff'
  secondary-container: '#aff2c2'
  on-secondary-container: '#32704a'
  tertiary: '#755b00'
  on-tertiary: '#ffffff'
  tertiary-container: '#cea72c'
  on-tertiary-container: '#4f3d00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#9af6b8'
  primary-fixed-dim: '#7ed99e'
  on-primary-fixed: '#00210f'
  on-primary-fixed-variant: '#00522d'
  secondary-fixed: '#aff2c2'
  secondary-fixed-dim: '#94d5a7'
  on-secondary-fixed: '#00210f'
  on-secondary-fixed-variant: '#0d512f'
  tertiary-fixed: '#ffe08e'
  tertiary-fixed-dim: '#ecc246'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#584400'
  background: '#f9f9ff'
  on-background: '#141b2b'
  surface-variant: '#dce2f7'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  container-max: 1440px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  section-gap: 64px
---

## Brand & Style
The design system for this platform focuses on "Green Impact Intelligence," merging high-stakes enterprise data with ecological stewardship. The brand personality is authoritative yet optimistic, positioning the platform as the definitive source of truth for sustainability metrics.

The visual style is **Modern Minimalism** with a **Premium Enterprise** finish. It prioritizes clarity and executive-level sophistication through:
- **Expansive Whitespace:** Strategic use of negative space to reduce cognitive load during complex data analysis.
- **Symmetrical Balance:** Centered or perfectly mirrored layouts that evoke a sense of stability and institutional trust.
- **Refined Precision:** Thin strokes, subtle gradients, and microscopic attention to alignment that mirror the accuracy of the platform’s intelligence.

## Colors
The palette is rooted in a "Conscious Corporate" aesthetic. 

- **Primary (Emerald Green):** Represents growth and environmental vitality. Used for primary actions and key success indicators.
- **Secondary (Dark Green):** Provides depth and enterprise-grade grounding. Used for navigation elements and secondary interactive states.
- **Accent (Gold):** Used sparingly to denote "Premium" insights, certifications, or high-value achievements.
- **Typography:** Deep Slate (#111827) is reserved for high-contrast headings to ensure readability, while Slate Gray (#4B5563) softens the body text for longer reporting formats.

## Typography
Inter is utilized for its exceptional legibility and systematic feel, essential for a data-driven SaaS. 

- **Weight Strategy:** Use Semibold (600) for section headers and Bold (700) for KPI values to create a clear visual hierarchy.
- **Scale:** High contrast between display sizes and body text emphasizes the "Intelligence" aspect of the platform.
- **Utility:** Labels and captions use a slightly tighter tracking and medium weights to remain distinct from body paragraphs.

## Layout & Spacing
The layout follows a **Fixed-Fluid Hybrid Grid**. Content is housed within a 1440px max-width container to maintain executive readability on ultra-wide monitors.

- **Rhythm:** An 8px linear scale governs all spacing.
- **Grid:** A 12-column system is used for dashboards.
- **Symmetry:** Content should be centered within viewports or balanced with equal-weight cards on the horizontal axis. 
- **Reflow:** On mobile, 3-column card layouts collapse into a single vertical stack with reduced margins (16px) to maximize screen real estate for charts.

## Elevation & Depth
This design system uses **Tonal Layering** combined with **Ambient Shadows** to create a sophisticated, "stacked" interface.

- **Surface Strategy:** Background is Very Light Gray (#F9FAFB). Primary content cards are pure White (#FFFFFF).
- **Shadows:** Use extremely soft, multi-layered shadows. A typical "Elevated Card" uses a 15% opacity tint of the Primary color mixed with a Neutral grey (e.g., `0px 10px 30px rgba(46, 139, 87, 0.08)`).
- **Interactive Depth:** On hover, cards should subtly lift (shadow expands) or show a microscopic 1px Emerald border to indicate focus.

## Shapes
The shape language is defined by **pronounced organic curves** within a structured environment. 

- **Cards & Containers:** Utilize `rounded-2xl` (1.5rem / 24px) to soften the "industrial" feel of data.
- **Buttons & Inputs:** Use `rounded-lg` (0.5rem / 8px) to maintain a professional, clickable appearance.
- **Badges:** Fully pill-shaped for quick status identification.

## Components
- **KPI Cards:** Feature a large bold metric, a secondary "trend" indicator (sparkline or percentage), and high internal padding (32px).
- **Progress Bars:** Dual-tone. The track uses a very faint Emerald Green (10% opacity) with a solid Emerald or Gold fill to indicate completion.
- **Modern Tables:** Remove vertical borders. Use horizontal dividers in a faint Gray (#E5E7EB). The header row should have a subtle background tint (#F9FAFB).
- **Status Badges:** Use "Soft" fills (light background with saturated text) for states like "Compliant" (Green), "At Risk" (Gold), or "Non-Compliant" (Red).
- **Sidebar Navigation:** A clean, fixed-left navigation with a white background. Active states are indicated by a vertical Emerald bar on the left edge and a shift to Emerald text.
- **Interactive Timelines:** Thin vertical lines with "node" points that expand on hover to show historical impact data.