---
name: Studio Aura
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c5c6cd'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8f9097'
  outline-variant: '#45474d'
  surface-tint: '#bbc6e2'
  primary: '#bbc6e2'
  on-primary: '#263046'
  primary-container: '#00081c'
  on-primary-container: '#6e7991'
  inverse-primary: '#545e76'
  secondary: '#e9c349'
  on-secondary: '#3c2f00'
  secondary-container: '#af8d11'
  on-secondary-container: '#342800'
  tertiary: '#c6c7c4'
  on-tertiary: '#2f312f'
  tertiary-container: '#070908'
  on-tertiary-container: '#787977'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d7e2ff'
  primary-fixed-dim: '#bbc6e2'
  on-primary-fixed: '#101b30'
  on-primary-fixed-variant: '#3c475d'
  secondary-fixed: '#ffe088'
  secondary-fixed-dim: '#e9c349'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#e2e3e0'
  tertiary-fixed-dim: '#c6c7c4'
  on-tertiary-fixed: '#1a1c1a'
  on-tertiary-fixed-variant: '#454745'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
  champagne-gold: '#C5A059'
  warm-ivory: '#FAF9F6'
  charcoal-surface: '#0A0A0A'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '400'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '300'
    lineHeight: '1.6'
    letterSpacing: 0.01em
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '300'
    lineHeight: '1.6'
  label-sm:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.15em
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 32px
  margin-desktop: 80px
  margin-mobile: 24px
  section-padding: 120px
---

## Brand & Style

This design system embodies the essence of "discreet luxury." It is designed to mirror the experience of walking through a high-end art gallery or a private boutique hotel—quiet, confident, and meticulously curated. The target audience includes discerning clientele seeking bespoke architectural and interior design services where the emphasis is on craftsmanship and spatial harmony.

The aesthetic follows a **Minimalist-Modern** approach with an emphasis on **Tonal Layering**. It prioritizes high-contrast imagery and "negative space" to allow the studio's portfolio to serve as the primary visual driver. The UI disappears to let the work breathe, using thin architectural lines and a restrained palette to guide the user through a sophisticated digital journey.

## Colors

The palette is rooted in deep, immersive dark tones to create a sense of intimacy and exclusivity. 

- **Primary:** A deep, near-black charcoal that serves as the canvas for all interfaces.
- **Secondary (Champagne Gold):** Used sparingly for interactive elements, hairline borders, and subtle accents. It should never feel "yellow," but rather metallic and muted.
- **Tertiary (Warm Ivory):** Reserved for primary body text and high-contrast labels to ensure readability against the dark background while maintaining a softer edge than pure white.
- **Named Accents:** "Champagne Gold" is a desaturated metallic used for sophisticated CTAs, while "Charcoal Surface" provides subtle contrast for container backgrounds.

## Typography

The typographic hierarchy establishes a dialogue between traditional elegance and modern clarity.

- **Headlines:** Use **Playfair Display**. Its high-contrast serifs convey authority and artistic flair. Display sizes should use tighter letter-spacing for a "masthead" feel.
- **Body:** Use **Montserrat** at a light weight (300). This provides a clean, architectural contrast to the serifs. Increased line-height (1.6) is mandatory to maintain the feeling of "breathable" space.
- **Labels:** Small labels, such as category tags or overlines, should be uppercase with generous letter-spacing to mimic architectural blueprints.

## Layout & Spacing

This design system utilizes a **Fixed Grid** model on desktop to maintain precise composition, transitioning to a fluid model on mobile.

- **Generous Voids:** Spacing is the most important "element" in the layout. Section paddings should be exceptionally large (120px+) to ensure each piece of content feels like a featured exhibit.
- **The 12-Column Grid:** Use a standard 12-column grid but lean toward asymmetrical compositions—for example, placing text in a 4-column block offset by a 6-column image.
- **Responsiveness:** On mobile, margins reduce to 24px, and vertical spacing compresses, but the "one-item-per-viewport" philosophy should remain to prevent a cluttered feel.

## Elevation & Depth

To maintain a "discreet" look, this design system avoids heavy drop shadows. Depth is achieved through:

- **Tonal Layering:** Containers use `#0A0A0A` (Charcoal Surface) against the base `#00081C` background to create subtle separation.
- **Thin Lines:** 1px solid borders in Muted Gold or low-opacity Ivory define sections without adding visual weight.
- **Backdrop Blurs:** For navigation bars or overlays, use a subtle "Glassmorphism" effect with a high blur (20px) and low opacity (10%) to maintain context of the imagery beneath.

## Shapes

The shape language is **Sharp (0px)**. 

In interior design, clean lines and 90-degree angles represent structural integrity and modernism. All buttons, image containers, and input fields must have square corners. The only exception is the use of circular elements for specific decorative "stamps" or iconography to provide a singular point of organic contrast.

## Components

- **Buttons:** Primary buttons are ghost-style with a 1px Champagne Gold border and uppercase Montserrat text. On hover, the background fills with a subtle gold tint, and the text remains Ivory.
- **Input Fields:** Minimalist underlines only. No boxes. Labels float above the line in the `label-sm` style.
- **Cards:** For portfolio items, cards are borderless with the image filling the entire container. Titles appear in `headline-md` on hover via a soft fade-in transition.
- **Navigation:** A minimal top bar with wide-spaced links. Use a "hamburger" menu even on desktop if the site contains more than five sections to keep the initial view pristine.
- **Dividers:** Use 1px wide horizontal or vertical lines in Muted Gold to separate distinct content blocks, reminiscent of architectural drafting lines.
- **Imagery:** All images should utilize a slight desaturation or warm filter to align with the Brand Palette.