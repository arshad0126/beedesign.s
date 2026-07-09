# ⚜️ Bee Design — Women's Fashion Studio

<p align="center">
  <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600" alt="Bee Design Banner" width="100%" style="border-radius: 8px;" />
</p>

---

## ✦ The Digital Flagship of Bespoke Haute Couture

**Bee Design** is a luxury, premium digital flagship for a Women's Fashion Studio. Dedicated to providing an elegant, magazine-style experience, it lets customers discover, personalize, and co-create bespoke haute couture outfits designed around their individual body shape and style personality.

Rather than a generic transactional e-commerce checkout, Bee Design operates as a **digital atelier** where client and designer co-create tailored expressions of identity.

---

## 🌟 Brand Philosophy & Pillars

* **Experience First:** Elegant Framer Motion transitions, high-contrast serif typography, and generous, balanced white space mirror the feel of an elite fashion editorial.
* **Bespoke Customization:** Outfits are tailored to individual client measurement profiles rather than off-the-rack sizing.
* **Artisanal Integrity:** Focuses on premium luxury fabrics (Mulberry silks, Mikado satins, Belgian linens, heavy velvets) and hand-applied craftsmanship details.
* **Consultative Trust:** Dedicated virtual suite bookings, personal fittings, and a lifetime alterations promise foster close customer relationships.

---

## 🛠️ Technology Stack & Architecture

The application is built on a modern, future-ready architecture designed for optimal Core Web Vitals, accessibility, and high performance:

* **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack) & [React 19](https://react.dev/)
* **Type Safety:** [TypeScript](https://www.typescriptlang.org/) (strict compilation config)
* **Styling & Layout:** [Tailwind CSS v4](https://tailwindcss.com/) (CSS variables based setup)
* **Animations:** [Framer Motion](https://www.framer.com/motion/) (premium luxury micro-interactions)
* **Database & Auth:** [Supabase](https://supabase.com/) (PostgreSQL with Row-Level Security policies)
* **Icons:** [Lucide React](https://lucide.dev/)

---

## 📁 Studio Folder Structure

The project uses a clean, modular structure separating presentation, business logic, and database schemas:

```text
bee-design/
├── public/                 # Brand assets, favicon, lookbook placeholders
├── src/
│   ├── app/                # Next.js App Router (Pages, sitemap, robots indexing)
│   │   ├── about/          # Our Story & Atelier Philosophy
│   │   ├── bridal/         # Private Bridal Suite & Appointment booking
│   │   ├── collections/    # Design Houses Archive
│   │   ├── customize/      # Interactive Custom Design Studio
│   │   ├── products/       # Products catalog & details with Zoom Inspector
│   │   └── contact/        # Contact Inquiry portal & Registry support
│   ├── components/         # Reusable UI component library
│   │   ├── ui/             # Core primitives (Buttons, Accordion, Modal)
│   │   ├── layout/         # Header/Navbar, Footer, Studio transition wrappers
│   │   └── luxury/         # Bespoke visual cards
│   ├── hooks/              # Custom state handlers (useCart, useAuth)
│   ├── lib/                # Database configurations & Supabase client wrapper
│   ├── services/           # API layer & LocalStorage mock client fallback
│   ├── styles/             # globals.css (Tailwind configuration variables)
│   └── types/              # Core TypeScript interface definitions
├── supabase/
│   └── schema.sql          # PostgreSQL table structures & RLS migrations
├── .env.example            # Environment variables blueprint
├── next.config.ts          # Next.js configuration (Remote lookbook image routing)
└── tsconfig.json           # TypeScript configuration with path aliases (@/*)
```

---

## ✨ Core Experience Modules

### 1. The Digital Atelier (Custom Design Studio)
A multi-step co-creation journey that guides users to build custom outfits:
* **Step 1:** Select design silhouette / upload inspiration sketches.
* **Step 2:** Select premium fabrics (Pure silk, linen, velvet, etc.).
* **Step 3:** Design neckline and sleeve cuts.
* **Step 4:** Add embroidery specs and custom sizing notes.
* **Step 5:** Submit directly to our registry.

### 2. Zoom-Enabled Product Catalog
High-resolution interactive lookbook detailing fabric, embroidery details, care instruction disclosures, direct consultations, and a detail zoom slider for stitching inspection.

### 3. Private Bridal Suite Booking
A specialized booking engine for bridal parties to schedule 8-week design timelines, fittings, and select custom lace/organzas.

---

## 🔑 Installation & Local Setup

### 1. Clone the Repository
```bash
git clone https://github.com/arshad0126/beedesign.s.git
cd beedesign.s
```

### 2. Install Dependencies
Ensure you have Node.js 18+ installed:
```bash
npm install
```

### 3. Configure Database Credentials
Create a `.env.local` file at the root of the project:
```bash
cp .env.example .env.local
```
Add your project details:
```ini
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```
> **Note:** If no credentials are provided, Bee Design automatically falls back to an in-memory client state + local storage layer, keeping the entire customization and booking flow fully interactive.

### 4. Deploy Database Schema
Execute the SQL code in [supabase/schema.sql](file:///c:/Users/hp/.gemini/antigravity-ide/scratch/bee-design/supabase/schema.sql) inside the Supabase SQL editor to create the necessary tables (`profiles`, `products`, `customization_requests`, and `consultations`) with proper RLS policies.

### 5. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the luxury studio.

---

## 🎨 Luxury Styling Tokens

Visual variables are configured inside `src/app/globals.css` using Tailwind v4 custom properties:
* **Background Colors:** Ivory Base (`#FAF9F6`), Fitting Suite Champagnes (`#F5EFEB`)
* **Text & Contrast:** Charcoal (`#1C1A17`), Dark Greys (`#4A4A4A`)
* **Accents:** Muted Gold (`#C5A880`), Bright Accent Gold (`#D4AF37`)
* **Typography:** `Cormorant Garamond` (heady luxury serif) & `Outfit` (clean readable sans-serif).

---

⚜️ Crafted with care for the **Bee Design Women's Fashion Studio**.
