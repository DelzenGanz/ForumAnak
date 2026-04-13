# Claude Code Prompt — Forum Anak Kota Semarang Demo Website

## Context
Ini adalah demo website untuk keperluan sales pitch ke Forum Anak Kota Semarang — organisasi partisipasi anak yang dibentuk oleh Pemerintah Kota Semarang di bawah naungan DP3A (Dinas Pemberdayaan Perempuan dan Perlindungan Anak). Website ini dibuat oleh Synthesis Lab sebagai free demo prototype untuk ditunjukkan ke pengurus forum, supaya mereka bisa melihat seperti apa website mereka jika dibangun secara profesional. Mereka saat ini TIDAK punya website — hanya Instagram (@forumanaksemarang, ~3.7K followers) dan TikTok.

Target user: anak-anak dan remaja (di bawah 18 tahun), pengurus forum, serta pihak pemerintah/DP3A. Jadi desainnya harus playful dan colorful tapi tetap punya kredibilitas institusional.

---

## Tech Stack
- React 19 + Vite
- Tailwind CSS v4
- Framer Motion for animations
- No backend — pure frontend, semua data di `src/data/` files
- Google Fonts loaded via `<link>` di `index.html`

---

## Design System

### Pattern: Sticker Collage + Scroll Storytelling

Ini BUKAN dark theme editorial. Ini BUKAN neubrutalism. Ini BUKAN generic SaaS landing page.

Ini adalah **scrapbook-meets-magazine**: elemen-elemen visual yang terlihat seperti stiker, potongan kertas, dan cutout yang ditempel di atas kanvas bersih. Cards dan elements punya slight rotation (tilted 1–3°), beberapa elemen punya "tape" effect di sudutnya (decorative CSS pseudo-element yang terlihat seperti selotip transparan). Hand-drawn doodle accents di background (garis lengkung, bintang, panah — bisa pakai SVG inline sederhana). Sections di-reveal secara progresif saat scroll, dengan parallax layers ringan dan sticky text pada beberapa bagian.

**Yang membuat ini UNFORGETTABLE:**
- Kartu-kartu program yang sedikit miring (tilted) dengan shadow yang terasa "ditempel"
- Doodle SVG accents (bintang, lingkaran, garis bergelombang) yang muncul dengan animasi draw-on saat scroll
- Hero section dengan illustrated SVG scene (abstract kids/community silhouettes)
- Wavy section dividers antar section (bukan garis lurus)
- Scroll-triggered reveals yang membuat konten terasa "hidup"

### Colors
| Token | CSS Variable | Value | Usage |
|---|---|---|---|
| Background | `--bg` | `#FFFDF7` | Warm off-white page base |
| Surface | `--surface` | `#FFFFFF` | Cards |
| Surface Alt | `--surface-alt` | `#FFF4E6` | Alternating section backgrounds |
| Surface Teal | `--surface-teal` | `#E8FAF8` | Teal-tinted section bg |
| Primary | `--primary` | `#FF6B35` | Main accent — energetic orange |
| Primary Hover | `--primary-hover` | `#E85A25` | Orange hover/active |
| Secondary | `--secondary` | `#4ECDC4` | Teal/mint — trust, freshness |
| Tertiary | `--tertiary` | `#FFE66D` | Warm yellow — highlights, badges |
| Quaternary | `--quaternary` | `#FF8ED4` | Soft pink — decorative blobs |
| Dark | `--dark` | `#2D3436` | Primary text |
| Muted | `--muted` | `#636E72` | Subtext, captions |
| Light Border | `--border` | `#E8E4DD` | Card borders, dividers |

### Typography
- **Display / Hero:** `Baloo 2` (800) — rounded, bubbly, distinctly playful. TIDAK BOLEH pakai Inter, Poppins, atau font generic.
- **Headings:** `Nunito` (700/800) — friendly rounded sans-serif, clean tapi warm
- **Body:** `DM Sans` (400/500) — readable, modern
- Load semua dari Google Fonts:
```html
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Nunito:wght@600;700;800&family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400&display=swap" rel="stylesheet">
```

### Tailwind v4 Theme (di `index.css`)
```css
@import 'tailwindcss';

@theme {
  --color-bg: #FFFDF7;
  --color-surface: #FFFFFF;
  --color-surface-alt: #FFF4E6;
  --color-surface-teal: #E8FAF8;
  --color-primary: #FF6B35;
  --color-primary-hover: #E85A25;
  --color-secondary: #4ECDC4;
  --color-tertiary: #FFE66D;
  --color-quaternary: #FF8ED4;
  --color-dark: #2D3436;
  --color-muted: #636E72;
  --color-border: #E8E4DD;

  --font-display: 'Baloo 2', cursive;
  --font-heading: 'Nunito', sans-serif;
  --font-body: 'DM Sans', sans-serif;
}
```

### Design Elements — Detail Penting

**Sticker/Collage Effects (CSS):**
- Cards punya `rotate-1`, `rotate-2`, `-rotate-1`, `-rotate-2` secara random — TIDAK semua card lurus
- Beberapa card punya pseudo-element "tape" di top-left atau top-right:
  ```css
  .tape::before {
    content: '';
    position: absolute;
    top: -6px;
    left: 20px;
    width: 50px;
    height: 18px;
    background: rgba(255, 230, 109, 0.6);
    transform: rotate(-3deg);
    border-radius: 2px;
  }
  ```
- Drop shadow yang terasa "ditempel": `shadow-[4px_4px_0px_rgba(0,0,0,0.08)]` atau `shadow-[6px_6px_0px_var(--color-secondary)]` untuk colored shadows

**Doodle SVG Accents:**
- Buat 4-5 simple inline SVG components: `<DoodleStar />`, `<DoodleCircle />`, `<DoodleArrow />`, `<DoodleWave />`, `<DoodleSparkle />`
- Masing-masing adalah SVG path sederhana (hand-drawn style, stroke-only, no fill)
- Warna: primary, secondary, atau tertiary
- Animasi: draw-on effect menggunakan `strokeDasharray` + `strokeDashoffset` animated via Framer Motion saat in view
- Ditaruh di background sections secara decorative — position absolute, z-index di belakang content

**Wavy Section Dividers:**
- Antar section, bukan garis lurus — pakai SVG wave:
  ```jsx
  const WaveDivider = ({ color = 'var(--color-bg)', flip = false }) => (
    <svg viewBox="0 0 1440 80" className={`w-full block ${flip ? 'rotate-180' : ''}`} preserveAspectRatio="none">
      <path d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,50 1440,40 L1440,80 L0,80 Z" fill={color} />
    </svg>
  )
  ```

**Illustrated Hero SVG:**
- Buat abstract SVG illustration di hero section — silhouettes of kids (simple geometric shapes representing children raising hands, berdiri bersama, atau membentuk lingkaran)
- Gunakan warna primary, secondary, tertiary, quaternary
- BUKAN image file — build langsung sebagai inline SVG component `<HeroIllustration />`
- Style: flat design, geometric shapes, NO realistic proportions — simplified dan playful
- Ukuran besar, di sebelah kanan hero text (desktop) atau di bawah text (mobile)

**Framer Motion Patterns:**
- JANGAN pakai `fadeUp` yang sama untuk setiap section. Variasikan:
  - Hero: staggered reveal (headline → subtitle → CTA → illustration, masing-masing delay 0.15s)
  - Cards: `scale: [0.8, 1]` + `opacity: [0, 1]` + `rotate: [-5, targetRotation]` — terasa seperti stiker "ditempel"
  - Doodles: draw-on with `pathLength: [0, 1]`
  - Stats/numbers: countUp animation
  - Sections: `y: [60, 0]` + `opacity` with different spring configs
- Gunakan `whileInView` dengan `viewport: { once: true, margin: '-100px' }`
- Untuk scroll storytelling sections: gunakan `useScroll` + `useTransform` dari Framer Motion untuk parallax effect ringan

---

## Sections & Content

### 1. Navbar
- Fixed top, background white dengan backdrop-blur saat scroll
- Logo area: teks "Forum Anak" (font-display, primary color) + "Kota Semarang" (font-heading, dark)
- Nav links (desktop): Tentang, Program, Struktur, Galeri, Gabung
- CTA button: "Hubungi Kami" — rounded-full, bg-primary, text-white
- Mobile: hamburger menu dengan slide-in drawer dari kanan, background surface-alt
- Navbar elevates (adds shadow) on scroll

### 2. Hero Section
- Background: `--bg` dengan decorative blobs — 2-3 large circles (primary, secondary, tertiary) di position absolute, opacity 0.08–0.12, blur 60–80px
- Layout: dua kolom (desktop). Kiri = text content, kanan = `<HeroIllustration />`
- Mobile: single column, text di atas, illustration di bawah

**Content:**
- Badge di atas headline: pill shape, bg-tertiary, text-dark, font-heading text-xs uppercase tracking-wide → "✨ Wadah Partisipasi Anak Kota Semarang"
- Headline (font-display, ~4xl md:6xl):
  ```
  Suara Anak,
  Masa Depan Kota
  ```
  - "Suara Anak," dalam warna dark
  - "Masa Depan Kota" dalam warna primary
- Subtitle (font-body, text-muted, max-w-md):
  "Forum Anak Kota Semarang adalah rumah untuk bercerita, bermain, beraksi, dan berkreasi — menjembatani suara anak-anak dengan pemerintah kota sejak 2009."
- Dua CTA buttons:
  - "Gabung Sekarang" → rounded-full, bg-primary, text-white, shadow-lg, hover:scale-105
  - "Kenali Kami ↓" → rounded-full, border-2 border-dark, text-dark, hover:bg-dark hover:text-white
- Small stats row di bawah CTA (3 items, inline):
  - "16 Kecamatan" | "177 Kelurahan" | "Sejak 2009"
  - Style: font-heading font-bold text-primary untuk angka, font-body text-sm text-muted untuk label

### 3. Tentang Section
- Background: `--surface-alt`
- Wavy divider di atas section (dari bg ke surface-alt)

**Layout:** Scroll storytelling — sticky headline di kiri, scrolling content cards di kanan (desktop). Mobile: stacked normally.

**Content:**
- Section label: "Tentang Kami" (small, uppercase, tracking-wide, text-secondary, font-heading)
- Headline (font-heading, text-3xl): "Apa itu Forum Anak?"
- Scrolling content (3 cards, stacked vertically, stagger reveal):

**Card 1 — Wadah Partisipasi:**
> Forum Anak Kota Semarang adalah organisasi anak yang dibentuk Pemerintah Kota Semarang untuk mempromosikan partisipasi anak dalam pembangunan kota. Dibentuk sejak tahun 2009, forum ini menjadi jembatan antara anak-anak dan pengambil kebijakan.

**Card 2 — Pelopor & Pelapor (2P):**
> Setiap anggota Forum Anak berperan sebagai Pelopor — menjadi agen perubahan yang mengajak teman-temannya berkegiatan positif, dan Pelapor — menyampaikan aspirasi dan melaporkan permasalahan anak ke pemerintah.

**Card 3 — Kota Layak Anak:**
> Semarang berkomitmen sebagai Kota Layak Anak. Forum Anak menjadi salah satu indikator utama pemenuhan hak partisipasi anak, memastikan suara anak-anak terwakili dalam proses pembangunan kota.

- Masing-masing card: bg-surface, rounded-2xl, p-6, border border-border, satu punya tape effect, satu slightly tilted

### 4. Program Kegiatan
- Background: `--bg`
- Wavy divider di atas

**Content:**
- Section label: "Program Kami"
- Headline: "Kegiatan Seru Forum Anak"
- Subtitle: "Dari diskusi sampai aksi nyata — ini yang kami lakukan!"

**Card grid (2 kolom desktop, 1 kolom mobile) — 5 program cards:**
Setiap card: bg-surface, rounded-2xl, p-6, border, shadow sticker-style. Masing-masing card punya rotation ringan yang berbeda. Ada emoji icon besar di atas sebagai visual.

1. **🎤 NGOBRAS** (Ngobrol Asik)
   - "Diskusi santai antar anggota forum membahas isu anak dan remaja. Tempat curhat, berbagi ide, dan merumuskan solusi bareng-bareng."

2. **🤲 FASTER** (Forum Anak Semarang Tebar Takjil)
   - "Program Ramadhan untuk berbagi takjil sambil belajar berwirausaha. Anak-anak belajar mengelola usaha kecil dari persiapan hingga distribusi."

3. **🏘️ Aktivasi Kecamatan**
   - "Mengaktifkan Forum Anak di setiap kecamatan Semarang. Workshop, lomba, dan diskusi untuk meningkatkan partisipasi anak di tingkat lokal."

4. **🏛️ Kongres Forum Anak**
   - "Kongres tahunan dimana anak-anak merumuskan gagasan dan usulan yang akan disampaikan langsung kepada Walikota Semarang."

5. **📋 Musrenbang Anak**
   - "Anak-anak berpartisipasi dalam musyawarah perencanaan pembangunan, memastikan suara mereka didengar dalam kebijakan kota."

### 5. Suara Anak Indonesia (Highlight Section)
- Background: gradient dari `--primary` ke `--primary-hover`, text-white
- Full-width, bold section
- Headline: "Suara Anak Indonesia 2024"
- Subtitle: "Lima isu utama yang disuarakan Forum Anak Nasional kepada Presiden RI"
- 5 isu singkat dalam horizontal scroll cards (mobile) atau grid (desktop):
  1. 🪪 Pemenuhan Hak Sipil — optimalisasi KIA dan akta kelahiran
  2. 💍 Pencegahan Perkawinan Anak — satgas pencegahan di tingkat bawah
  3. 🚭 Perlindungan dari Rokok & NAPZA — regulasi berbasis hak anak
  4. 📚 Pemerataan Pendidikan — fasilitas ramah anak di wilayah 3T
  5. 🛡️ Stop Kekerasan & Eksploitasi — sosialisasi dan implementasi UU

### 6. Struktur Organisasi
- Background: `--surface-teal`
- Wavy divider di atas

**Content:**
- Section label: "Struktur"
- Headline: "Dari Kota Sampai RT"
- Visual: hierarchy diagram/tree — bisa pakai nested cards atau connected nodes:
  ```
  Forum Anak Kota Semarang
       ↓
  16 Forum Anak Kecamatan
       ↓
  177 Forum Anak Kelurahan
       ↓
  Forum Anak RT / RW
  ```
- Style: large rounded pill/badge untuk setiap level, connected with dashed lines atau arrows
- Warna tiap level berbeda (primary → secondary → tertiary → quaternary)
- Di bawah diagram: note text "Di bawah naungan DP3A Kota Semarang (Dinas Pemberdayaan Perempuan dan Perlindungan Anak)"

### 7. Galeri Kegiatan
- Background: `--bg`
- Headline: "Momen Seru Kami"
- Grid: 6 placeholder images — pakai rounded-2xl, beberapa tilted, scattered look
- Placeholder: `https://placehold.co/400x300/FF6B35/FFFFFF?text=Forum+Anak` (variasi warna: gunakan juga secondary dan tertiary sebagai bg)
- Hover effect: scale up + remove rotation → straighten

### 8. Gabung / CTA Section
- Background: `--surface-alt` dengan decorative doodles (stars, circles)
- Headline (font-display): "Yuk, Gabung Forum Anak!"
- Subtitle: "Terbuka untuk semua anak-anak dan remaja di Kota Semarang. Mari berpartisipasi dalam membangun kota yang lebih baik!"
- CTA button besar: "Hubungi Kami via WhatsApp" → link ke `https://wa.me/6285701253618` (nomor kontak Gita, pengurus)
- Secondary link: "Follow Instagram Kami → @forumanaksemarang"
- Social icons row: Instagram, TikTok

### 9. Footer
- Background: `--dark`, text-white
- Logo text: "Forum Anak Kota Semarang"
- Tagline: "Wadah Partisipasi Anak · Pelopor & Pelapor"
- Credit: "Di bawah naungan Dinas Pemberdayaan Perempuan dan Perlindungan Anak (DP3A) Kota Semarang"
- Social links: Instagram, TikTok
- Copyright: "© 2025 Forum Anak Kota Semarang. All rights reserved."
- Small text: "Demo website by Synthesis Lab"

---

## Behavior & Interactions

- **Smooth scroll** antar sections via nav links
- **Navbar:** backdrop-blur on scroll, adds shadow. Mobile = hamburger with slide-in drawer
- **Framer Motion animations:**
  - Hero: staggered entrance (badge → headline → subtitle → CTAs → illustration), spring physics
  - Sticker cards: `whileInView` scale + rotate into place, staggerChildren: 0.1
  - Doodle SVGs: `pathLength` draw-on animation saat masuk viewport
  - Stats numbers: count-up from 0
  - Scroll storytelling (Tentang): `useScroll` + `useTransform` untuk parallax pada sticky section
  - Gallery images: hover → `rotate: 0`, `scale: 1.05`
- **Mobile responsive:** semua grid jadi single column, font sizes turun, illustration di bawah text
- **No dark mode** — situs ini selalu light/bright

---

## File Structure
```
src/
  components/
    Navbar.jsx
    Hero.jsx
    HeroIllustration.jsx    ← inline SVG abstract kids illustration
    WaveDivider.jsx          ← reusable wavy section divider
    Doodles.jsx              ← DoodleStar, DoodleCircle, DoodleArrow, DoodleWave, DoodleSparkle
    Tentang.jsx
    Program.jsx
    SuaraAnak.jsx
    Struktur.jsx
    Galeri.jsx
    CTA.jsx
    Footer.jsx
  data/
    programs.js              ← array of program objects {emoji, title, subtitle, description}
    suaraAnak.js             ← array of 5 isu SAI 2024
    struktur.js              ← hierarchy data
  App.jsx
  main.jsx
  index.css                  ← Tailwind v4 @theme config + custom CSS (tape effect, doodle styles)
```

---

## Critical Reminders
- JANGAN pakai Inter, Poppins, Roboto, atau font generic. Stick to Baloo 2 + Nunito + DM Sans.
- JANGAN pakai dark theme. Ini situs anak-anak, harus bright dan colorful.
- JANGAN pakai layout yang sama untuk setiap section — variasikan antara grid, sticky scroll, full-width, cards.
- JANGAN lupa rotation pada cards — ini yang bikin "sticker collage" feel. Variasikan antara `rotate-1`, `rotate-2`, `-rotate-1`, `-rotate-2`.
- JANGAN pakai grain overlay atau noise texture — keep it clean dan bright.
- Setiap section HARUS punya character visual yang berbeda — doodles, blob backgrounds, wavy dividers, atau colored shadows.
- Hero illustration HARUS inline SVG, bukan image placeholder.
- Mobile-first responsive — test di 375px width.
