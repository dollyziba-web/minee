# ZINAT LUXE — Full-Stack Luxury Fashion E-Commerce Web Application

**ZINAT LUXE** is a full-stack, enterprise-grade luxury women's fashion e-commerce web application based in Nigeria. Built with an editorial haute couture visual aesthetic, Zinat Luxe combines high-touch digital atelier craftsmanship with modern e-commerce infrastructure: PostgreSQL / Supabase with Row-Level Security, Paystack payment processing, customer authentication, an interactive shopping cart with Nigerian delivery zones, real-time inventory management, and a private administrator suite.

---

## 1. Brand Identity & Specifications

- **Brand Name**: ZINAT LUXE
- **Category**: Luxury Women's Couture & Ready-to-Wear
- **Location**: Nigeria (Nationwide courier dispatch & worldwide express shipping)
- **Primary Currency**: Nigerian Naira (`NGN` / `₦`)
- **Official Email**: [dollyziba@gmail.com](mailto:dollyziba@gmail.com)
- **Concierge Phone / WhatsApp**: `09129129572` (International: `+2349129129572`)

### Official Colour Palette
| Tone | Hex Code | Purpose |
| :--- | :--- | :--- |
| **Warm Ivory** | `#F8EDE6` | Editorial page backgrounds, negative space, and canvas |
| **Soft Blush** | `#F7E8E1` | Subtle container highlights, badge accents, and borders |
| **Deep Burgundy** | `#7B1528` / `#64151D` | Signature brand colour, primary CTAs, active states, and accents |
| **Champagne Gold** | `#B99462` | Luxury borders, status badges, price highlights, and icon rings |
| **Rich Black** | `#171414` | High-contrast typography, navigation elements, and footer |
| **Pure White** | `#FFFFFF` | Crisp product presentation cards, drawers, and modal overlays |

---

## 2. Technology Stack & Architecture

- **Frontend Framework**: React 18 with TypeScript
- **Tooling & Bundler**: Vite 6 (Fast HMR, optimized production tree-shaking)
- **Routing**: React Router 6 (`BrowserRouter` with dynamic slugs)
- **Styling**: Tailwind CSS with custom typography scale and brand tokens
- **Typography**: 
  - Headings: *Cormorant Garamond* & *Playfair Display*
  - Body & UI: *Manrope* & *Inter*
- **Icons**: Lucide React
- **Database & Backend**: 
  - PostgreSQL hosted via Supabase
  - 15 relational tables with strict Foreign Key cascades
  - Row Level Security (RLS) policies protecting customer data
  - PostgreSQL triggers for automatic `updated_at` timestamps and customer profile generation on sign-up
- **State Management & Persistence**:
  - `AuthContext`: Session lifecycle, role verification (`admin` vs `customer`), address book, and profile updates.
  - `CartContext`: Real-time shopping bag state, size & colour validation, Nigerian delivery zone selector, and coupon discounts.
  - `WishlistContext`: Persistent client wishlist across browsing sessions.
  - `storeService.ts`: Reactive service layer bridging Supabase and high-speed local reactive persistence.
- **Payment Processing**: Paystack inline / popup integration with verified NGN integer kobo calculations.

---

## 3. Database Schema & Supabase Setup

The complete relational schema and RLS security policies are located in:
`supabase/migrations/20261127000000_zinat_luxe_schema.sql`

### Core Tables Included:
1. `profiles`: Customer profiles with name, phone, avatar, and role (`customer` | `admin`).
2. `categories`: Luxury product taxonomy (`DRESSES`, `TOPS`, `TWO-PIECE SETS`, `CORPORATE WEAR`, `HANDBAGS`, `SHOES`, `ACCESSORIES`).
3. `products`: Haute couture catalogue with slugs, descriptions, composition, care instructions, and stock status.
4. `product_images`: Multi-angle editorial gallery URLs for each garment.
5. `product_variants`: Size (`XS`, `S`, `M`, `L`, `XL`), colour, and SKU inventory tracking.
6. `delivery_zones`: Nigerian courier zones (Lagos Express, Lagos Standard, Abuja / PH Express, Nationwide Inter-State, International DHL).
7. `promotions`: Promo codes with percentage/fixed discounts, expiration dates, minimum spend, and usage counters.
8. `orders`: Orders with status tracking (`pending_payment`, `confirmed`, `preparing`, `in_transit`, `delivered`, `cancelled`).
9. `order_items`: Line-item breakdown preserving historical price, selected size, and color.
10. `payments`: Paystack transaction reference, channel, status, and payment timestamp.
11. `customer_addresses`: Saved delivery addresses with Nigerian states and default badges.
12. `wishlist_items`: User saved items synchronized across devices.
13. `reviews`: Verified purchase ratings and editorial reviews.
14. `contact_submissions`: Client inquiry messages logged for atelier review.
15. `newsletter_subscribers`: Email subscriber registry.

### How to Apply Migration in Supabase:
1. Create a free project at [supabase.com](https://supabase.com).
2. Go to your Supabase project dashboard -> **SQL Editor**.
3. Open `supabase/migrations/20261127000000_zinat_luxe_schema.sql` and paste the full script into the editor.
4. Click **Run**. All 15 tables, indexes, triggers, and RLS policies will be initialized.

---

## 4. Environment Variables

Create a `.env` file in the project root:

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key

# Paystack Configuration
VITE_PAYSTACK_PUBLIC_KEY=pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxx
PAYSTACK_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

> **Note**: Even if Supabase credentials are not yet configured in `.env`, the application automatically operates with its internal reactive persistence store (`storeService.ts`), allowing full local development, testing, order creation, and admin management out of the box!

---

## 5. Application Routes & Key Features

| Route | Purpose & Key Features |
| :--- | :--- |
| `/` | **Editorial Homepage**: Luxury two-column hero with couture model, "The Latest Edit", Shop by Category, Brand Statement, and newsletter. |
| `/products/:slug` | **Product Detail Page**: High-resolution image gallery, interactive size selector with stock alerts, colour swatches, Add to Bag, garment care guide, and curated related pieces. |
| `/cart` | **Shopping Bag**: Item table, quantity adjustment, promo code engine (`WELCOME10`, `LUXE20K`), delivery zone calculator, and direct checkout CTA. |
| `/checkout` | **Luxury 5-Step Checkout**: Customer details, saved/new Nigerian shipping address, courier delivery zone selection, Paystack online payment, and WhatsApp concierge fallback. |
| `/checkout/confirmation` | **Order Confirmation**: Order reference (`ZL-2026-XXXX`), Paystack transaction ID, delivery summary, item breakdown, and direct WhatsApp tracking link. |
| `/gallery` | **Couture Catalogue**: Filterable by category, price sorting, live search, size availability indicators, and 1-click wishlist toggle. |
| `/account` | **Customer Portal**: Tabbed dashboard with Overview, Order Tracker (visual 5-stage progress bar), Address Book, Saved Wishlist with 1-click Move to Bag, and Profile settings. |
| `/admin` | **Administrator Suite**: Role-protected management portal featuring real-time revenue analytics, Product CRUD, stock adjusters, order dispatch status controls, and coupon creation. |
| `/login` & `/register` | **Authentication**: Luxury sign-in/sign-up with pre-configured demo presets. |
| `/about`, `/service`, `/contact` | **Brand Pages**: Atelier heritage, bespoke services with premium imagery, and validated contact inquiry form. |

---

## 6. Pre-Configured Demo Accounts for Testing

To allow immediate verification of customer and administrator capabilities without requiring external email SMTP verification, two pre-provisioned demo accounts are available:

### 👑 Administrator Account
- **Email**: `admin@zinatluxe.com`
- **Password**: `ZinatAdmin2026!`
- **Access**: Full access to `/admin` dashboard (revenue metrics, product creation/editing, inventory stock updates, order dispatch status controls, and promotion codes).

### 🛍️ Client Account
- **Email**: `client@zinatluxe.com`
- **Password**: `ZinatClient2026!`
- **Access**: Customer dashboard at `/account` (pre-seeded orders, saved Nigerian addresses, and active wishlist).

---

## 7. Testing Promo Codes & Nigerian Delivery Zones

When testing the shopping cart (`/cart`) or checkout (`/checkout`):
- **Promo Code 1**: `WELCOME10` (10% off entire order)
- **Promo Code 2**: `LUXE20K` (₦20,000 flat discount on orders over ₦150,000)

### Configured Nigerian Delivery Zones:
- **Lagos Island & Lekki (Express 24H)**: ₦3,500
- **Lagos Mainland (Standard 48H)**: ₦2,500
- **Abuja & Port Harcourt (Express Air)**: ₦7,500
- **Nationwide (Interstate Courier)**: ₦5,500
- **International Express (DHL Worldwide)**: ₦35,000

---

## 8. Local Development & Production Build

### Running the Local Development Server
```bash
# Install dependencies
npm install

# Start Vite dev server on port 5173
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production
```bash
npm run build
```
This generates the optimized production bundle in the `dist/` directory.

### Previewing the Production Build
```bash
npm run preview
```

---

## 9. Deployment to Production

### Deploying to Vercel
1. Push your repository to GitHub.
2. Log in to [vercel.com](https://vercel.com) and click **Add New Project**.
3. Import the repository.
4. Set Build Command: `npm run build` and Output Directory: `dist`.
5. Add the Environment Variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_PAYSTACK_PUBLIC_KEY`).
6. Deploy!

For single-page application routing on Vercel, a `vercel.json` rewrite file is already configured:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

*ZINAT LUXE — Curated Haute Couture & Contemporary Luxury for the Discerning Woman.*
