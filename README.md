# Embassy IT Solutions — Visitor Management Software (VMS) Website

A modern, responsive, five-page B2B corporate website designed and built for **Embassy IT Solutions (Bengaluru, India)** showcasing its **Visitor Management Software (VMS)** suite.

All company information, product descriptions, modules, features, contact details, Google Maps location, official logo, brand colors, and social media channels are sourced directly from **[www.embassyit.com](https://embassyit.com/)**, paired with custom AI-generated visuals tailored to Indian corporate offices, gated apartment communities, and school campuses.

---

## 🗺️ Five-Page Sitemap

| # | Page | Route | Key Highlights |
|---|------|-------|----------------|
| 1 | **Home** | `/` (`/#/`) | Full-bleed reception hero, official EITS journey counters (`01` Vision, `10+` Years, `650+` Customers, `1200+` Websites & Apps), 3 VMS product cards, 4-step Visitor Pass Generation Cycle, "Take off Traditional Pen & Logbook", and Illustrative Photo-ID Visitor Pass with the official EITS logo. |
| 2 | **About Us** | `/#/about` | Official company introduction, Our Vision banner, Why Embassy IT Solutions, 5 Core Values (`Micro Solutions`, `Optimal Approach`, `Passion for Quality`, `Service Conscious`, `Timely Deliveries`), and the 2010–2020 Our Journey timeline. |
| 3 | **VMS Solutions** | `/#/solutions` | Sticky product switcher + **three strictly separated product sections**:<br>• **Corporate VMS (`EITS-VMS`)**: 3 core modules, 6 advantages, 16 features.<br>• **Apartment VMS (`C-Gate`)**: Gate Module, Residents Module, RWA Module + 10 RWA benefits.<br>• **School VMS**: Standard PC / Touch-screen kiosk deployment + 16 school security features.<br>• Side-by-side product comparison matrix. |
| 4 | **VMS Enquiry Form** | `/#/enquiry` | Interactive B2B enquiry form with field validation, pre-selectable product (`EITS-VMS`, `C-Gate`, `School VMS`), product-specific feature checkboxes, enquiry summary preview, Copy-to-Clipboard, and direct send via **Email** (`sales@embassyit.com`) or **WhatsApp** (`+91 98863 32347`). |
| 5 | **Contact Us** | `/#/contact` | Official Bengaluru office address (R.R. Chambers, Vasanth Nagar), all 4 phone numbers + Contact Person (`Mr. Bhanu`), all 4 department emails, business hours, **embedded Google Map**, and official social media channels. |

---

## 🎨 Brand Identity, Assets & Social Media Links

### Color Palette (Extracted from `embassyit.com` & EITS Logo)
- **Logo Primary Blue:** `#1F6FC5` (`--color-brand-600`)
- **Top-Bar / Counter Blue:** `#3A86D4` (`--color-brand-500`)
- **Deep Enterprise Navy:** `#0B2F57` (`--color-brand-900`)
- **EITS Logo Accent Red:** `#E31E24` (`--color-accent`)
- **Clean Corporate Background:** `#FFFFFF` with subtle `#F8FAFC` / `#EEF5FC` section contrast
- **Typography:** `Mulish` (the modern Google Fonts successor to `Muli` used on `embassyit.com`)

### Logo & AI-Generated Visuals (`src/assets/`)
- `logo.webp` & `favicon.png` — Official **Embassy IT Solutions (eITS — Enhanced IT Services)** logo and favicon from `embassyit.com`.
- `hero-reception.jpg` — Modern Bengaluru corporate reception desk visitor check-in.
- `corporate-kiosk.jpg` — Self-service touch-screen visitor check-in kiosk with biometric scanner and thermal pass printer (`EITS-VMS`).
- `apartment-gate.jpg` — Security guard using a digital tablet at a gated residential apartment community entrance (`C-Gate`).
- `school-security.jpg` — School front-office desk with parent biometric fingerprint verification and pass printing (`School VMS`).
- `visitor-badge.jpg` — Photo-ID visitor badge with badge printer and barcode scanner.
- `about-team.jpg` — Bengaluru software engineering team collaborating in a modern office.

### Official Social Media Links (Placed Wherever Logos Appear)
All social media logos in the **Top Contact Bar**, **Mobile Menu Drawer**, **Desktop Right-Edge Quick-Action Rail**, **Footer (beneath the EITS logo)**, **About Us page**, and **Contact Us page** link directly to Embassy IT Solutions' official profiles:

- **Facebook:** [https://www.facebook.com/EITSallinonesolutions](https://www.facebook.com/EITSallinonesolutions)
- **Instagram:** [https://www.instagram.com/embassyitsolution](https://www.instagram.com/embassyitsolution)
- **Twitter / X:** [https://x.com/EmbassyITSEO](https://x.com/EmbassyITSEO)
- **LinkedIn:** [https://www.linkedin.com/company/embassyitsolutions2022/](https://www.linkedin.com/company/embassyitsolutions2022/)
- **YouTube:** [https://www.youtube.com/@eits-embassyitsolutions703](https://www.youtube.com/@eits-embassyitsolutions703)
- **WhatsApp:** [https://api.whatsapp.com/send?phone=919886332347](https://api.whatsapp.com/send?phone=919886332347)
- **Main Website:** [https://embassyit.com/](https://embassyit.com/)

---

## 🛠️ Tech Stack & Project Structure

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 7 (`@vitejs/plugin-react`, `vite-plugin-singlefile`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router (`react-router-dom`)
- **Icons & Motion:** `lucide-react` + `framer-motion`
- **Deployment Config:** `vercel.json` (pre-configured for zero-config Vercel deployment)

```text
├── index.html                  # HTML entry with inline EITS favicon & Mulish font
├── package.json                # Scripts & dependencies
├── tsconfig.json               # TypeScript configuration
├── vercel.json                 # Vercel framework, build & SPA rewrite configuration
├── vite.config.ts              # Vite + React + Tailwind CSS configuration
└── src/
    ├── App.tsx                 # Router setup + Vercel clean-URL sync
    ├── index.css               # Brand theme tokens & utility classes
    ├── main.tsx                # React DOM root
    ├── assets/                 # Official EITS logo, favicon & AI-generated images
    ├── components/
    │   ├── Icon.tsx            # Reusable Lucide feature icon mapper
    │   ├── Layout.tsx          # TopBar, Header, Mobile Drawer, Footer & Floating Rail
    │   ├── SocialIcons.tsx     # Official Facebook, Instagram, X, LinkedIn, YouTube & WhatsApp SVGs
    │   └── ui.tsx              # Reveal animations, SectionHeading, PageHero & CTASection
    ├── data/
    │   └── site.ts             # Single source of truth for EITS company & VMS product content
    └── pages/
        ├── Home.tsx            # Page 1: Home
        ├── About.tsx           # Page 2: About Us
        ├── Solutions.tsx       # Page 3: VMS Solutions (EITS-VMS, C-Gate, School VMS)
        ├── Enquiry.tsx         # Page 4: VMS Enquiry Form
        └── Contact.tsx         # Page 5: Contact Us + Embedded Google Map
```

---

## 💻 Manual: How to Run Locally

### 1. Prerequisites
Make sure you have the following installed on your computer:
- **Node.js** `v18.18+` or `v20+` (Download from [nodejs.org](https://nodejs.org/))
- **npm** `v9+` (bundled automatically with Node.js)

Verify your installation in a terminal:
```bash
node -v
npm -v
```

### 2. Install Dependencies
Open a terminal in the project root folder and install all packages:
```bash
npm install
```

### 3. Start the Local Development Server
Run the Vite development server with hot-reload:
```bash
npm run dev
```
- Open the local URL shown in your terminal (typically **`http://localhost:5173`**) in your browser.
- Any edits you make to files in `src/` will update live in the browser.

### 4. Type-Check & Build for Production
To verify TypeScript types and generate a production bundle in `dist/`:
```bash
npx tsc --noEmit
npm run build
```

### 5. Preview the Production Build Locally
To test the compiled production build locally before deploying:
```bash
npm run preview
```
- Open **`http://localhost:4173`** in your browser to inspect the production build.

---

## 🚀 Manual: How to Deploy on Vercel

This repository includes a pre-configured **`vercel.json`** file (`framework: "vite"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`, and SPA route rewrites), making it 100% ready for Vercel deployment.

### Option A: Deploy via GitHub + Vercel Dashboard (Recommended)

1. **Push the project to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Embassy IT Solutions VMS 5-page website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
2. **Import into Vercel:**
   - Sign in at **[https://vercel.com](https://vercel.com)** (using your GitHub account).
   - Click **"Add New..." → "Project"**.
   - Select your GitHub repository and click **"Import"**.
3. **Verify Build Settings (Auto-detected from `vercel.json`):**
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. **Deploy:**
   - Click **"Deploy"**. Within ~30–60 seconds, Vercel will build and publish your live HTTPS URL (e.g., `https://embassyit-vms.vercel.app`).
   - Every future `git push` to `main` will automatically trigger a fresh production deployment.

### Option B: Deploy Directly from Terminal (Vercel CLI)

If you want to deploy straight from your machine without GitHub:

1. **Run Vercel CLI from the project root:**
   ```bash
   npx vercel
   ```
2. **Follow the interactive prompts:**
   - Log in to your Vercel account when prompted.
   - Confirm **Set up and deploy?** → `Y`
   - Confirm project name and accept the auto-detected settings (`vercel.json` handles everything).
3. **Deploy to Production:**
   ```bash
   npx vercel --prod
   ```
   The terminal will output your live production URL immediately.

### Connecting a Custom Domain (Optional)
To host the site on an official subdomain such as **`vms.embassyit.com`**:
1. Open your project in the **Vercel Dashboard → Settings → Domains**.
2. Enter `vms.embassyit.com` and click **Add**.
3. Add the `CNAME` record shown by Vercel (`cname.vercel-dns.com`) in your `embassyit.com` DNS provider. Vercel will provision the SSL certificate automatically.

---

## 📬 Notes on Enquiry Form Submission
- The **VMS Enquiry Form** (`/#/enquiry`) performs full client-side validation (product selection, full name, organisation, email format, 10-digit Indian phone number, city, and consent).
- Because this is a static frontend deployment with no backend database, submitting the form opens a validated **Enquiry Summary** allowing the visitor to immediately dispatch the pre-formatted enquiry to **`sales@embassyit.com`** via Email or **`+91 98863 32347`** via WhatsApp (or copy the summary).
- To enable silent server-side email delivery in the future, connect an API endpoint such as Formspree, Web3Forms, or a Vercel Serverless Function (`/api/enquiry`).
