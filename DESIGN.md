# FinTap — Reference Design System, Motion Inventory & Asset Specification

Extracted directly from the live production site `https://fintap.framer.website/` (HTML, inline CSS, production JS bundles, and Headless Chrome CDP inspection at `1440×900`, `768×1024`, and `390×844`).

---

## 1. Routes & Pages

| Route | Theme | Purpose |
| --- | --- | --- |
| `/` | Dynamic Light (`#FCFCFC`) → Dark (`#00010A`) on scroll | Main FinTap mobile app landing page |
| `/QR` | Light (`#FCFCFC`) | Full-viewport QR code download page with close button returning to `/` |
| `/404` (`not-found`) | Dark (`#00010A`) | Custom 404 error page with sticky dark header and "Go Home" CTA |

---

## 2. Design Tokens

### 2.1 Color Palette

| Token | Value | Usage |
| --- | --- | --- |
| `--color-brand-blue` | `#0888FF` (`rgb(8, 136, 255)`) | Primary CTA fill, outlined CTA border/text, "5 000 000 people" highlight |
| `--color-brand-blue-hover` | `rgba(8, 136, 255, 0.9)` | Primary CTA hover fill |
| `--color-brand-blue-pressed` | `#0075E3` | Primary CTA active/pressed fill |
| `--color-brand-blue-card` | `#0788FF` (`rgb(7, 136, 255)`) | Dark Bento Feature 3 solid accent card |
| `--color-brand-blue-tint` | `#F5FAFF` | Outlined CTA light-mode hover tint |
| `--color-bg-light` | `#FCFCFC` (`rgb(252, 252, 252)`) | Light canvas background (Hero → Testimonials) |
| `--color-bg-dark` | `#00010A` (`rgb(0, 1, 10)`) | Midnight dark canvas background (Security → Footer & 404) |
| `--color-surface-white` | `#FFFFFF` | Light feature cards, integration cards, testimonial cards |
| `--color-header-pill-light` | `rgba(252, 252, 252, 0.7)` | Sticky FinTap logo pill in light zone (`backdrop-filter: blur(74px)`) |
| `--color-header-pill-dark` | `rgba(0, 15, 9, 0.7)` | Sticky FinTap logo pill in dark zone (`backdrop-filter: blur(74px)`) |
| `--color-cta-outline-dark-bg` | `rgba(0, 0, 0, 0.8)` | Outlined "Get the template" button background in dark zone |
| `--color-text-primary` | `#000000` | Headings & primary light-mode copy |
| `--color-text-card-title` | `#0C0C0C` | Testimonial author names |
| `--color-text-secondary` | `#646464` | Hero subtitle |
| `--color-text-muted` | `#757575` | Feature subtitles, integration descriptions |
| `--color-text-quote` | `#595959` | Testimonial quote body |
| `--color-text-role` | `#7A7A7A` | Testimonial author role |
| `--color-text-dark-sub` | `#9B9B9B` | Anti-fraud subtitle lead line |
| `--color-text-dark-muted` | `rgba(255, 255, 255, 0.3)` | Dark bento dimmed spans & footer disclaimer |
| `--color-text-dark-half` | `rgba(255, 255, 255, 0.5)` | Dark bento Feature 3 dimmed spans & 404 subtitle |
| `--color-text-qr-sub` | `#6C6C6C` | Bottom QR CTA subtitle |
| `--color-footer-link` | `#4D4E53` (hover `#595A5E`) | Footer Behance credit link |
| `--color-mosaic-tile` | `#121212` | Inactive mosaic pyramid squares (`64×64`, `radius: 16px`) |
| `--color-mosaic-pink` | `#EE1AC6` (glow `#EA25C5`) | Left pyramid col 2 glowing square |
| `--color-mosaic-mint` | `#A0FFB4` | Left pyramid col 3 glowing square |
| `--color-mosaic-teal` | `#189AAC` | Left pyramid col 4 glowing square |
| `--color-mosaic-gold` | `#FFC600` | Right pyramid col 2 glowing square |
| `--color-mosaic-emerald` | `#24FF7B` | Right pyramid col 6 glowing square |
| `--color-star` | `#FFC700` | App Store / Google Play rating stars |

### 2.2 Gradients & Glows

- **Hero Bottom Fade**: `linear-gradient(180deg, rgba(252, 252, 252, 0) 0%, #FCFCFC 100%)`
- **Light Section Gradient Headlines** (`Supercharged with integrations`, `What people say about us`):
  `linear-gradient(99deg, rgb(0, 0, 0) 23.48%, rgba(0, 0, 0, 0.38) 100%)`
- **Anti-Fraud Metallic Blue Headline**:
  `linear-gradient(176.099deg, rgb(95, 178, 255) 30%, rgba(96, 179, 255, 0.38) 100%)`
- **Bottom QR CTA & 404 Metallic White Headline**:
  `linear-gradient(176.099deg, rgb(255, 255, 255) 30%, rgba(255, 255, 255, 0.38) 100%)`
- **Dark Bento Glass Card Surface**:
  `radial-gradient(173.81% 173.81% at 50% -4.76191%, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.05) 100%)`
- **Dark Bento Ambient Halo (`bg blur`)**:
  `width: 1040px; height: 1089px; border-radius: 1000px; background: rgba(8, 135, 255, 0.1); filter: blur(100px);`
- **Ticker Edge Mask**:
  `linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 12.5%, rgba(0,0,0,1) 87.5%, rgba(0,0,0,0) 100%)`

### 2.3 Shadows & Radii

- **Light Elevated Card Shadow** (Light Feature 1–4, Integration Card, Testimonial Card):
  `0px 2px 2px 0px rgba(0, 0, 0, 0.05), 0px 1px 1px 0px rgba(0, 0, 0, 0.05), 0px 0px 0px 1px rgba(0, 0, 0, 0.05)`
- **Quick Actions Hover Illustration Shadow**:
  `0px 16px 24px 0px rgba(39, 22, 38, 0.25)`
- **Dark Bento Card Shadow**:
  `0px 3px 7px 0px rgba(0, 0, 0, 0.22)` + `1px solid #000000` outer hairline border
- **Mosaic Neon Tile Glow** (for hex `C`):
  `0 0.8px 4px ${C}0a, 0 2.4px 12px ${C}1f, 0 6.4px 32px ${C}51, 0 20px 100px ${C}`
- **Border Radii**:
  - Buttons / Header CTA pills: `14px` (header pill logo `18px`, store rating pills `9999px`)
  - Light Bento Feature Cards: `32px` (hover illustrations morph to `60px`)
  - Integration & Testimonial Cards: `16px`
  - Dark Bento Cards: `24px`
  - Mosaic Tiles: `16px`
  - QR Card Container: `16px` / `20px`

### 2.4 Typography

- **Primary Font**: `Inter` via `next/font/google` (weights `400`, `500`, `600`, `700`, `900`).
- **Store Pill Accent Font**: `ALS Hauss Medium` via `next/font/local` (`public/fonts/ALSHauss-Medium.ttf`, weight `400`/`500`).

| Role | Desktop (`>=1440px`) | Desktop MD (`1200–1439px`) | Tablet (`810–1199px`) | Mobile (`<=809px`) | Weight | Line Height | Tracking |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Hero H1 (`PAYMENTS AND TRANSFERS.`) | `90px` | `75px` | `64px` | `42px` (or `52px` at 768) | `900` | `1.2` | `-0.05em` |
| Hero Subtitle | `20px` | `20px` | `18px` | `16px` | `500` | `1.4` | `-0.03em` |
| Stats Headline (`Downloaded by more than`) | `48px` | `44px` | `38px` | `29px` | `600` (`700` blue span) | `1.3` | `-0.03em` |
| Store Pill Label (`App Store` / `Google Play`) | `20px` | `20px` | `18px` | `17px` | `400` (`ALS Hauss Medium`) | `1.2` | `-0.04em` |
| Store Pill Score (`4.9` / `4.8`) | `18px` | `18px` | `16px` | `16px` | `400` (`ALS Hauss Medium`) | `1` | `-0.05em` |
| Light Feature Card Title | `56px` | `56px` | `50px` | `44px` | `500` | `1.2` | `-0.05em` |
| Light Feature Card Subtitle | `20px` | `20px` | `18px` | `18px`–`20px` | `500` | `1.25` | `-0.05em` |
| Section H3 (`Supercharged with...`, `What people say...`) | `48px` | `48px` | `42px` | `36px` | `500` | `1.2` | `-0.05em` |
| Integration Title | `18px` | `18px` | `18px` | `18px` | `500` | `1.2` | `-0.03em` |
| Integration Description | `16px` | `16px` | `15px` | `15px` | `500` | `1.4` | `-0.03em` |
| Testimonial Name / Role / Quote | `16px` / `14px` / `15px` | same | same | same | `500` / `400` / `500` | `1.5` / `1.2` / `1.4` | `-0.03em` / `-0.02em` / `-0.02em` |
| Anti-Fraud Display | `100px` | `84px` | `68px` | `50px` | `500` | `1.1` | `-0.05em` |
| Anti-Fraud Subtitle | `18px` | `18px` | `18px` | `18px` | `500` | `1.3` | `-0.05em` |
| Dark Bento Card 1 Title (`Low percent...`) | `60px` | `54px` | `48px` | `44px` | `600` | `1.1` | `-0.03em` |
| Dark Bento Card 2 Copy (`Buy now, pay later.`) | `24px` | `24px` | `22px` | `20px` | `600` | `1.2` | `-0.03em` |
| Dark Bento Card 3 Title (`Designed for wise control...`) | `50px` | `46px` | `42px` | `40px` | `600` | `1.1` | `-0.03em` |
| Dark Bento Card 4 Title (`Get real-time notifications...`) | `32px` | `30px` | `26px` | `22px` | `600` | `1.2` | `-0.03em` |
| Bottom QR CTA Display (`See what you'll discover`) | `80px` | `72px` | `60px` | `48px`–`53px` | `600` | `1.2` | `-0.04em` |
| Bottom QR CTA Subtitle | `22px` | `20px` | `18px` | `18px` | `500` | `1.2` | `-0.04em` |
| Footer Legal Copy | `10px` | `10px` | `10px` | `10px` | `400` | `1.5` | `-0.04em` |

### 2.5 Breakpoints

- **Desktop XL**: `>= 1440px`
- **Desktop MD**: `1200px – 1439px`
- **Tablet**: `810px – 1199px`
- **Mobile**: `<= 809px`

---

## 3. Section-by-Section Architecture (Top to Bottom)

1. **Fixed Dynamic Canvas (`Bg`) & Sticky Navigation (`Header`)**:
   - Full-viewport fixed backdrop smoothly interpolating `#FCFCFC` ↔ `#00010A` as the user crosses into the Dark zone.
   - Sticky top header (`height: 100px` desktop / `80px` mobile, `px-10` desktop):
     - Left: Frosted glass FinTap pill (`130×36` logo inside `px-4 py-2.5 rounded-[18px]`, `backdrop-blur-[74px]`, swaps black/white logo). Centered on mobile.
     - Right (Desktop/Tablet): Outlined `Get the template` button (`#0888FF` border/text, links to Contra payment link) + solid blue `Download FinTap` button with Apple & Google Play white icons (links to `/QR`).
     - Mobile (`<=809px`): Right buttons hidden from header; floating `Download FinTap` pill pinned centered at bottom (`bottom: 24px`).

2. **Hero + Scroll-Linked Phone Showcase & Stats (Light Zone, Part 1)**:
   - Ambient pastel gradient background (`hero-gradient-bg.png`, `1440×1080`, `object-cover`) fading to `#FCFCFC` at bottom.
   - Centered bold uppercase hero headline: `PAYMENTS AND TRANSFERS.` / `FAST AND SAFE.`
   - Subtitle: `Local and international transfers, 1000+ types of payments, up to 3% of cashbacks and a lot more`
   - Primary CTA pill: `Download FinTap` (hidden on mobile where bottom sticky pill serves as CTA).
   - **3D Scroll-Scrubbed Phone Mockup (`hero-phone-mockup.png`)**: Starts large and tilted in 3D (`perspective: 1200px`, `rotateX: 40deg`, `scale: 0.7`) emerging from bottom of hero; as user scrolls down into the Stats stage, smoothly straightens (`rotateX: 0deg`), scales down (`0.25` on desktop), and glides left (`x: -400px` on 1440px, `-300px` on 1200px, `-240px` on tablet; stays centered on mobile) to frame the Stats block on the right.
   - **Stats Block**: `"Downloaded by more than"` + blue `"5 000 000 people"`, plus two interactive `300px` pill links: `App Store ★ 4.9` and `Google Play ★ 4.8` (rendered in `ALS Hauss Medium`).

3. **Partner Logo Marquee (`Ticker`)**:
   - Seamless infinite leftward scrolling track (`40px/s`) displaying 8 `#CDCDCD` vector logos with `linear-gradient` horizontal fade masks on left/right edges (`12.5%` fade).

4. **Staggered Light Bento Features (4 Cards)**:
   - Desktop 2-column staggered masonry (`max-width: 1040px`, `500px` card width, `40px` column/row gap; Column 1 starts `64px` lower than Column 2). Single column on mobile.
   - Column 1: **Analytics** (`789px` tall, `feature-analytics.png`) & **All your finance** (`612px` tall, `feature-all-finance.png`).
   - Column 2: **Quick actions** (`578px` tall, `feature-quick-actions.png`) & **Subscriptions** (`823px` tall, `feature-subscriptions.png`).
   - Desktop cards are **draggable with inertia snap-to-origin** and feature **spring hover expansions** on their illustrations.

5. **Supercharged with Integrations**:
   - Draggable `56×56` 3D aqua lightning badge (`badge-integrations.png`).
   - Gradient H3: `Supercharged with integrations`.
   - 3×3 grid (`max-width: 1041px`, `gap: 24px`, 2-col on tablet, 1-col on mobile) of 9 white cards: Zapier, Framer, Airtable, Figma, Telegram, Twitter, ChatGPT, Stripe, Lemon Squeezy.

6. **What People Say About Us (Dual-Row Scroll-Scrubbed Testimonials)**:
   - Draggable `56×56` 3D dark-green chat badge (`badge-testimonials.png`).
   - Gradient H3: `What people say about us`.
   - Two full-bleed overflow-hidden horizontal rows of `400px`-wide white testimonial cards (`gap: 24px`) scrubbing in opposite directions on scroll:
     - Row 1 (6 cards): Ravshan Ismoilov, Xayrulla Hamidov, Lehman Cozy, Jack Grealish, Eddie Howe, Elizabeth Harmon (`x: 0 → -630`).
     - Row 2 (7 cards): Philipp Foden, Taylor Swift, Ilkay Gündogan, Fatima Usman, Cody Gakpo, Alexandra McLean, Linus Torvalds (`x: -1060 → -30`).

7. **Dark Zone — Comprehensive Security of Anti-Fraud**:
   - Crossing into the Dark Zone smoothly morphs fixed `Bg` to `#00010A` and sticky `Header` to dark glass.
   - Centered giant dark 3D padlock (`security-lock-bg.png`, `850×943`) scaling up (`0.5 → 1`, `opacity: 0.3 → 1`) on scroll.
   - Foreground stack scaling up (`0.5 → 1`, `opacity: 0.5 → 1`) on view:
     - Draggable `50×50` glowing blue shield badge (`security-shield-badge.png`).
     - Metallic sky-blue gradient display: `Comprehensive security of anti-fraud`.
     - Two-line subtitle: `#9B9B9B` `"An extensive security system has been implemented"` + `#FFFFFF` `"for privacy of your money."`

8. **Dark Zone — Dark Bento Grid (4 Cards)**:
   - Centered `1040px` container over a massive `blur(100px)` blue ambient halo (`rgba(8, 135, 255, 0.1)`).
   - **Card 1** (`1040×500`, full width): Left copy `"Low percent commission for transfers"` (`percent` & `for` at 30% white) + Right angled dark transfer phone (`dark-transfer-phone.png`, `570×782`, clipped by `rounded-[24px]`).
   - **Bottom Row** (`24px` gap, 2 equal `508px` columns):
     - **Card 2** (Left, `508×564`): `"Buy now, pay later."` (white) + muted copy + stacked BNPL installment widget (`dark-bnpl-cards.png`, `380×227`).
     - **Right Stack** (`24px` gap):
       - **Card 3** (`508×368`, solid `#0788FF`): `"Designed for wise control of your money."` (`wise control` in 100% white, rest 50% white).
       - **Card 4** (`508×173`, dark radial glass): `"Get real-time notifications"` (white) + `"about all your transactions"` (30% white).

9. **Dark Zone — Bottom QR CTA ("See what you'll discover") & Glowing Mosaic Pyramids**:
   - Flanking mirrored 7-column staircase pyramids of `64×64` (`rounded-[16px]`, `gap: 8px`) `#121212` squares (hidden on mobile):
     - Left column heights (L→R): `8, 7, 6, 4, 3, 2, 1` with glowing squares at col 2 row 5 (`#EE1AC6` pink), col 3 row 3 (`#A0FFB4` mint), col 4 row 3 (`#189AAC` teal).
     - Right column heights (L→R): `1, 2, 3, 4, 6, 7, 8` with glowing squares at col 2 row 1 (`#FFC600` gold), col 6 row 7 (`#24FF7B` emerald).
   - Center CTA stack: Metallic white gradient `"See what you'll discover"`, subtitle `"Scan the QR to download FinTap today on iOS and Android"`, and draggable `250×250` QR code (`qr-code.png`).

10. **Footer**:
    - Full-width (`px-10`, `max-width: 1440px`), flex row on desktop / stacked on mobile:
      - Left: White FinTap logo (`130×36`) + uppercase legal disclaimer (`10px`, `rgba(255,255,255,0.3)`) with Behance attribution link (`THE ORIGINAL WORK`).
      - Right: 5 `32×32` social icon links (`gap: 20px`): Instagram, Facebook, X, Telegram, LinkedIn.

---

## 4. Motion Inventory

| Element | Library / Mechanism | Trigger | From → To | Spring / Timing |
| --- | --- | --- | --- | --- |
| `Bg` & `Header` light↔dark | `framer-motion` + IntersectionObserver | Dark section enters viewport (`amount: 0`, reversible) | Light `#FCFCFC` ↔ Dark `#00010A`, header pill & CTA colors | `spring(stiffness: 500, damping: 60, mass: 1)` |
| `phone screen` 3D glide | `framer-motion` `useScroll` + `useTransform` + `useSpring` | Scroll through Hero→Stats stage | Desktop 1440: `rotateX: 40→0, scale: 0.7→0.25, y: -260→0, x: 0→-400` (responsive per breakpoint) | `spring(stiffness: 1000, damping: 80, mass: 0.1)` |
| `stats` 3D unfold | `framer-motion` `useScroll` + `useTransform` | Scroll into Stats stage | Desktop: `rotateX: 40→0, scale: 0.3→1`; Mobile: `opacity: 0→1, scale: 0.2→1, y: -70→0` | `spring(stiffness: 500, damping: 60)` |
| Partner Logo `Ticker` | CSS `@keyframes` seamless marquee | Continuous mount | `translateX(0) → translateX(-50%)` | `~40px/s`, linear, infinite |
| Light Bento Cards (×4) | `framer-motion` `drag` + hover state | Desktop pointer drag / hover | Drag snaps back (`dragSnapToOrigin`); Hover scales illustration + lifts title + shadow/radius morph | Drag: `inertia(bounceStiffness: 400, bounceDamping: 30)`; Hover: `spring(500, 60)` |
| Draggable Badges & QR (×4) | `framer-motion` `drag` | Pointer drag (`whileTap: grabbing`) | Elastic snap back to origin | `inertia(bounceStiffness: 400, bounceDamping: 30)` |
| Integration Cards (×9) | `framer-motion` hover | Pointer hover | Logo gently scales/tilts (`scale: 1.08`), subtle card lift | `spring(500, 60)` |
| Testimonials Row 1 & Row 2 | `framer-motion` `useScroll` + `useTransform` + `useSpring` | Scroll through Testimonials section | Row 1: `x: 0 → -630`; Row 2: `x: -1060 → -30` | `spring(stiffness: 500, damping: 60, mass: 1)` |
| Security `lock illustration` | `framer-motion` `useScroll` + `useTransform` | Scroll into Dark Security section | `opacity: 0.3→1, scale: 0.5→1` | Scrubbed smooth |
| Security `anit fraud` stack | `framer-motion` `useScroll` / `whileInView` | Enters viewport | `opacity: 0.5→1, scale: 0.5→1` | `spring(stiffness: 400, damping: 45)` |
| `/QR` page entrance | `framer-motion` mount | Page load | Heading (`delay: 0`) & QR (`delay: 0.2`) scale/fade in | `spring(stiffness: 400, damping: 30, mass: 1)` |

---

## 5. Local Asset Inventory (`public/`)

### 5.1 Raster Images

| Local Path | Intrinsic Dimensions | Size | Usage |
| --- | --- | --- | --- |
| `/images/hero-gradient-bg.png` | `4000×3000` | 517.0 KB | Hero ambient pastel backdrop |
| `/images/hero-phone-mockup.png` | `1420×2803` | 307.8 KB | Hero / Stats 3D scroll-scrubbed iPhone |
| `/images/feature-analytics.png` | `1200×1200` | 37.2 KB | Light Bento Card 1 — Analytics chart |
| `/images/feature-quick-actions.png` | `1120×1120` | 71.0 KB | Light Bento Card 2 — Quick send stack |
| `/images/feature-all-finance.png` | `1652×1120` | 49.0 KB | Light Bento Card 3 — Pill stickers |
| `/images/feature-subscriptions.png` | `1200×1336` | 186.6 KB | Light Bento Card 4 — Subscription icons |
| `/images/badge-integrations.png` | `145×144` | 4.9 KB | Integrations section draggable 3D badge |
| `/images/badge-testimonials.png` | `144×144` | 3.1 KB | Testimonials section draggable 3D badge |
| `/images/integration-lemon-squeezy.jpg` | `400×400` | 8.4 KB | Lemon Squeezy integration icon (`28×28` rounded) |
| `/images/security-lock-bg.png` | `2589×2872` | 322.3 KB | Dark Security giant 3D padlock |
| `/images/security-shield-badge.png` | `900×901` | 86.4 KB | Dark Security glowing blue shield badge |
| `/images/dark-transfer-phone.png` | `1206×1656` | 66.5 KB | Dark Bento Card 1 — Transfer phone UI |
| `/images/dark-bnpl-cards.png` | `1520×908` | 31.3 KB | Dark Bento Card 2 — BNPL installment stack |
| `/images/qr-code.png` | `4096×4096` | 109.1 KB | Bottom CTA & `/QR` page QR code |
| `/images/favicon.png` | `135×135` | 0.9 KB | Browser favicon |
| `/images/og-social-preview.png` | `1200×630` | 15.1 KB | OpenGraph social preview |
| `/images/avatars/ravshan.png` | `300×300` | 37.1 KB | Testimonial avatar (Ravshan Ismoilov) |
| `/images/avatars/xayrulla.png` | `176×176` | 9.2 KB | Testimonial avatar (Xayrulla Hamidov) |
| `/images/avatars/lehman.png` | `176×176` | 12.1 KB | Testimonial avatar (Lehman Cozy & Philipp Foden) |
| `/images/avatars/jack.png` | `176×176` | 13.8 KB | Testimonial avatar (Jack Grealish) |
| `/images/avatars/eddie.png` | `176×176` | 7.5 KB | Testimonial avatar (Eddie Howe) |
| `/images/avatars/elizabeth.png` | `176×176` | 11.9 KB | Testimonial avatar (Elizabeth Harmon) |
| `/images/avatars/taylor.png` | `176×176` | 13.7 KB | Testimonial avatar (Taylor Swift) |
| `/images/avatars/ilkay.png` | `176×176` | 10.4 KB | Testimonial avatar (Ilkay Gündogan) |
| `/images/avatars/fatima.png` | `176×176` | 9.5 KB | Testimonial avatar (Fatima Usman) |
| `/images/avatars/cody.png` | `176×176` | 14.0 KB | Testimonial avatar (Cody Gakpo) |
| `/images/avatars/alexandra.png` | `176×176` | 12.1 KB | Testimonial avatar (Alexandra McLean) |
| `/images/avatars/linus.png` | `176×176` | 13.7 KB | Testimonial avatar (Linus Torvalds) |

### 5.2 Local Font

- `/fonts/ALSHauss-Medium.ttf` (`158.1 KB`) — Loaded via `next/font/local` for App Store & Google Play rating pills.

### 5.3 Static Vector SVGs (`unoptimized` in `next/image`)

- Brand & Store Icons: `/svg/logo-fintap-light.svg` (`130×36`), `/svg/logo-fintap-dark.svg` (`130×36`), `/svg/icon-apple-white.svg` (`16×18`), `/svg/icon-play-white.svg` (`22×22`), `/svg/icon-appstore-dark.svg` (`30×30`), `/svg/icon-googleplay-dark.svg` (`30×30`)
- Marquee Partner Logos (8): `/svg/ticker/logo-1.svg` (`116×22`) through `/svg/ticker/logo-8.svg` (`71×28`)
- Integration Logos (8 SVG + 1 JPG): `/svg/integrations/{zapier,framer,airtable,figma,telegram,twitter,chatgpt,stripe}.svg`
- Footer Social Icons (5): `/svg/socials/{instagram,facebook,x,telegram,linkedin}.svg` (`32×32`)

---

## 6. Duseat Rebuild — Approved Reference Section Mapping

While anchoring the overall Light (`#FCFCFC`) ↔ Dark (`#00010A`) design system, typography, and fixed 3D scroll-scrubbed Hero phone (`HeroStatsSection.tsx`) to FinTap, the Duseat site integrates specific approved Framer reference architectures populated exclusively with real `duseat.com` brand data, app screens, plans, and legal copy:

- **Chrom (`chrom.framer.website`)**:
  - **Floating Morphing Navbar (`Header.tsx`)**: Wide transparent top state (`max-w-[1120px]`) spring-morphing on scroll into a compact frosted glass pill (`max-w-[860px]`, `rounded-[20px]`, multi-layer elevation shadow) with soft ice-blue `#DBF4FF` `Download App` CTA; smoothly adapts to dark frosted glass in the `#00010A` Dark Zone.
  - **Smooth Blur Reveal (`SmoothReveal.tsx`)**: Chrom blur-to-sharp entrance (`blur(8px) → blur(0px)`, `opacity: 0 → 1`, `y: 20 → 0`, cubic-bezier `[0.22, 1, 0.36, 1]`) applied across Light Zone headings and cards.
  - **Pricing Plans (`PricingSection.tsx`)**: Outer `#F5F5F5` `rounded-[32px]` card shells with `54px` header bands, glowing `#0AB7F9` blurred orb behind the highlighted `Power Agent` (`Best Offer`) plan, recessed `#F5F5F5` price + pill CTA block, and `#0AB7F9` checkmarks across all 4 real Duseat AED monthly plans (`Free AED 0`, `Pro Agent AED 199`, `Elite Agent AED 349`, `Power Agent AED 429`).
- **Plandex (`plandex.framer.website`)**:
  - **Duseat Club Features (`LightFeaturesSection.tsx` — "Put the power in your hands")**: Exact millimeter match to Plandex Control (`840px` centered rows = `400×400px` `rounded-[40px]` sky-cloud square + `80px` gap + `360px` clean H3/P copy, `120px` vertical spacing, large cropped real Duseat Club screens with scrubbed parallax, zero AI eyebrow tags or corner overlays).
  - **Global UAE Investors (`IntegrationsSection.tsx` — "Built for global UAE investors")**: Exact millimeter match to Plandex Features radial arch (`#FAFAFA` canvas, `1062px` stage with six `280px` `rounded-[30px]` white cards in true semi-circular orbital coordinates, duotone sky icons, and `284px`-bezel rising Duseat chat phone flush at bottom).
- **FinTap Partner Ticker (`PartnerTicker.tsx`) — UAE Master Developers**:
  - Seamless infinite marquee (`ticker-mask` + `animate-fintap-marquee`) rendering 8 official monochrome `#CDCDCD` vector SVGs (`public/svg/developers/{emaar,damac,nakheel,sobha,meraas,binghatti,omniyat,majid-al-futtaim}.svg`) at exact FinTap ticker cadence (`h-[72px]`, `gap-[88px]`).
- **Framer Marketplace Upgrades & Complete Multi-Page Site (`src/app/*`)**:
  - **Plandex (`plandex.framer.website`) — How Duseat Works (`HowItWorksSection.tsx`)**: Exact millimeter match to Plandex's `"Everything you need to stay organized and productive"` 2×2 bento (`960px` grid, `18px` gap, four `471×418px` `#FAFAFA` `rounded-[30px]` cards with aligned `360px` text block and `273px`-bezel real Duseat iPhone mockups emerging flush from the bottom edge, zero extra tags or overlays).
  - **Lunera (`lunera.framer.ai`) + Veyora + Reflect + INKVORA — Editorial Blog (`LatestInsightsSection.tsx`, `/blog`, `/blog/[slug]`)**: Homepage `"Insights to invest smarter."` matches Lunera's exact 3-column layout (`Blog` floating white pill, `48px` centered heading, `1140px` `16px`-gap clean cards with unobstructed `230px` `rounded-[20px]` photos, 2-line title + 2-line excerpt, centered black `Read More` pill); `/blog` and `/blog/[slug]` serve 10 full SSG articles + 26-topic archive and 6-tab "People Also Ask" Q&As.
  - **RealDev (`realdev.framer.website`) + AYLAAA (`aylaaa.framer.website`) — Global Investor (`/globalinvestor`) & UAE Developers (`/developer`)**: 6-continent explorer covering all 65 Duseat countries, cross-border challenges → solutions, regional FAQs, featured country corridors, plus 12 UAE master developers with official SVG logos, search/sort/filter controls, and Duseat's Role of Agents & Developers guide.
  - **AYLAAA + Veyora + Airglow Help Centre — About (`/about`), Knowledge Base (`/knowledge-base/investor`, `/knowledge-base/agent`), & Legal Center (`/privacy-policy`)**: Triplex Portal company story & License 1411520 transparency card, instant-search Investor Hub (10 sections / 17 tabs) & Agent Hub (7 tabs), and hash-synced Terms, Privacy, and Cookie Policy reader.

