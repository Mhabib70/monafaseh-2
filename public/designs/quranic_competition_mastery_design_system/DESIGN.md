---
name: Quranic Competition & Mastery Design System
colors:
  surface: '#f5fafa'
  surface-dim: '#d6dbdb'
  surface-bright: '#f5fafa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff5f5'
  surface-container: '#eaefef'
  surface-container-high: '#e4e9e9'
  surface-container-highest: '#dee3e3'
  on-surface: '#171d1d'
  on-surface-variant: '#3e494b'
  inverse-surface: '#2c3132'
  inverse-on-surface: '#edf2f2'
  outline: '#6e797b'
  outline-variant: '#bdc8cb'
  surface-tint: '#006876'
  primary: '#006572'
  on-primary: '#ffffff'
  primary-container: '#028090'
  on-primary-container: '#f6fdff'
  inverse-primary: '#77d4e5'
  secondary: '#9f4122'
  on-secondary: '#ffffff'
  secondary-container: '#fd8863'
  on-secondary-container: '#722104'
  tertiary: '#00685c'
  on-tertiary: '#ffffff'
  tertiary-container: '#008375'
  on-tertiary-container: '#f2fffb'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#9eefff'
  primary-fixed-dim: '#77d4e5'
  on-primary-fixed: '#001f24'
  on-primary-fixed-variant: '#004e59'
  secondary-fixed: '#ffdbd0'
  secondary-fixed-dim: '#ffb59e'
  on-secondary-fixed: '#3a0b00'
  on-secondary-fixed-variant: '#7f2a0d'
  tertiary-fixed: '#79f7e3'
  tertiary-fixed-dim: '#59dbc7'
  on-tertiary-fixed: '#00201c'
  on-tertiary-fixed-variant: '#005047'
  background: '#f5fafa'
  on-background: '#171d1d'
  surface-variant: '#dee3e3'
typography:
  display-lg:
    fontFamily: Bricolage Grotesque
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Bricolage Grotesque
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
  headline-lg:
    fontFamily: Bricolage Grotesque
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Bricolage Grotesque
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 30px
  headline-sm:
    fontFamily: Bricolage Grotesque
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  body-lg:
    fontFamily: Outfit
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 24px
  body-md:
    fontFamily: Outfit
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: Outfit
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
  label-lg:
    fontFamily: Outfit
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-md:
    fontFamily: Outfit
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
  label-sm:
    fontFamily: Outfit
    fontSize: 10px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-mobile: 0.75rem
  margin: 1.25rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.25rem
---

## Brand & Style

This design system reimagines sacred learning and Quranic memorization through an energetic, tactile, gamified lens. It harmonizes spiritual serenity with competitive momentum, motivating learners through competitive leagues, verse retention duels, and milestone badge progression.

The aesthetic fuses hyper-tactile 3D skeuomorphism with luminous pastel-tinted surfaces. Elements appear as physical, touchable objects—soft molded containers, frosted glass surfaces, and raised pill controls that invite finger interaction. The visual tone is warm, optimistic, and spiritual without feeling austere, utilizing serene oceanic teal, soft mint reflections, and vibrant warm peach highlights that energize competitive achievements and live match interfaces.

## Colors

The palette balances tranquil aquatic greens with spirited warm peach accents:

- **Primary Teal (`#028090`)**: Anchors critical navigation, primary pill actions, leaderboards, and key verse memorization trackers.
- **Secondary Peach (`#FF8A65`)**: Expresses competition, dynamic streak counters, live match timers, celebratory badge highlights, and XP bursts.
- **Tertiary Mint (`#00A896`)**: Signifies recitation accuracy, correct tajweed indicators, and mastery milestones.
- **Surface & Canvas (`#F4F9F9` to `#FFFFFF`)**: Creamy mint-tinted neutrals that soften screen glare during long memorization sessions, layered beneath frosted white cards (`rgba(255, 255, 255, 0.85)`).
- **Text & Contrast**: High-legibility deep forest-slate (`#0F383B`) ensures crystal-clear readability for Arabic, Persian, and Latin glyphs against pastel backdrops.

## Typography

Typography pairs the spirited, organic character of **Bricolage Grotesque** for headlines, ranking tiers, and scores with the clean geometry of **Outfit** for structural UI labels and metadata.

For Arabic Quranic script and Persian localization, standard system fallback maps to modern geometric Arabic typefaces (such as Vazirmatn or Shabnam), matching the optical weight, rounded terminals, and clear baseline proportion of Outfit. RTL reading directions flip glyph orientation naturally while keeping numerical scores and live timers legible and visually anchored.

## Layout & Spacing

Layout adheres to an 8pt spatial grid optimized for mobile ergonomics:

- **Mobile Canvas**: A fluid column grid featuring 16px lateral outer margins and 12px inner gutters keeps thumb interactions centered within easy reach.
- **RTL Fluidity**: All horizontal directional stacks, progress lines, badge listings, and dual-player competition brackets flow seamlessly from right to left in Arabic/Persian contexts.
- **Vertical Hierarchy**: Generous breathing space (`space-lg` to `space-xl`) between memorization modules and challenge cards prevents visual clutter, allowing 3D tactile containers room for ambient depth.

## Elevation & Depth

Depth is established through soft, multi-layered embossed shadows and tactile skeuomorphic styling rather than harsh dark drop shadows:

1. **Tactile Inset Level (Field Inputs & Recessed Meters)**: Inset dual-shadow (`inset 0 2px 4px rgba(2, 128, 144, 0.08), inset 0 -1px 2px rgba(255, 255, 255, 0.9)`) giving cards a smooth debossed bed.
2. **Elevated Card Level (Default Modules & Surah Tiles)**: Pure white or frosted translucent base with a dual soft cast: a diffuse base glow (`0 10px 24px -4px rgba(2, 128, 144, 0.08)`) combined with a crisp bottom-edge reflection (`0 2px 0 0 rgba(255, 255, 255, 0.8)`).
3. **Hyper-Tactile Skeuo Pill (Action Buttons & Floating Badges)**: Distinct pushable 3D pill structure with a pronounced lower bezel shadow (`0 4px 0 0 #015c68, 0 8px 16px rgba(2, 128, 144, 0.25)`). When pressed, the transform shifts `translateY(3px)` with reduced bottom thickness (`0 1px 0 0 #015c68`).
4. **Frosted Glass Float (Navigation Bars & Floating HUDs)**: Backing blur of `16px` combined with a subtle white perimeter rim (`border: 1px solid rgba(255, 255, 255, 0.7)`).

## Shapes

The design system embraces a **Pill-shaped (level 3)** geometry:

- **Buttons & Chips**: Completely pill-shaped (`border-radius: 9999px`) creating friendly, inviting contact points.
- **Primary Cards & Containers**: Hyper-rounded (`border-radius: 2rem`), referencing contemporary mobile skeuomorphic card treatments.
- **Avatars & 3D Badges**: Housed within squircle or spherical molded capsules with soft embossed borders and light-rim highlights.

## Components

### Buttons & Interactive Controls
- **Primary Pill Action**: Rich gradient fill (`#028090` to `#00A896`), crisp white bold text in Bricolage Grotesque, framed by a soft lower extrusion for a satisfying physical "squishy click" feeling.
- **Challenge / Duel Button**: Energetic peach gradient (`#FF8A65` to `#FF7043`) with raised lower depth, reserved for starting challenges, claiming rewards, and real-time multiplayer duels.
- **Quick-Action Squircle Icons**: Soft mint square containers with heavily rounded pill corners, housing 3D-styled icons (ayah bookmark, tajweed analyzer, daily quest).

### Cards & 3D Badges
- **Surah Progress Card**: Frosted white body with teal status progress tracks, glowing checkpoint nodes, and soft ambient drop shadows.
- **Competition League Cards**: Side-by-side player pods displaying rounded profile portraits, dynamic streak flame counters in warm peach, and live XP gauges.
- **Achievement & Quranic Badges**: 3D embossed emblems featuring subtle geometric Islamic star motifs rendered in polished enamel teal and soft gold accents.

### Inputs & Selection Controls
- **Search & Verse Selectors**: Pill-shaped recessed inputs with faint mint backgrounds (`#E0F2F1`), interior shadow depth, and teal icon accents.
- **Pill Segmented Switcher**: Fully rounded toggle containers with an animated pill thumb that slides between Juz, Surah, and Competition modes.
- **Radio Buttons & Checkmarks**: Rounded bulbous checkboxes that inflate with a spring animation when a memorization goal is completed.

### Navigation
- **Floating Pill Dock**: Frosted glass bottom bar with rounded cutout highlights, hovering smoothly over the canvas with teal glow states indicating active tabs.