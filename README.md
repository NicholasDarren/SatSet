# SATSET - Multi-Service Campus Delivery Platform

**SATSET** is an all-in-one localized campus delivery web application built specifically for the **Universitas Ciputra (UC) area**. Developed as a team project for the Creative Industry class and showcased at the **Ciputra World Surabaya Expo**, the platform enables a student-driven gig economy where UC students can register as **"Hustlers" (drivers)** to fulfill deliveries and earn income on campus.

The project is built using **Next.js 14 (App Router)** and a cloud-hosted Supabase PostgreSQL database, utilizing a custom **serverless database integration** with connection pooling (PgBouncer) to ensure resilient query handling under high concurrent traffic.

---

## 🌟 Concept & Vision

SATSET consolidates campus logistics into a single, cohesive user experience across three core pillars:
1.  **🍔 Food Delivery:** Order food directly from partner merchants around the UC area.
2.  **📦 Goods Delivery:** Fast parcel dispatch and package delivery across campus locations.
3.  **📄 Print Delivery:** Upload files, select print settings, and have physical documents printed and delivered straight to classrooms.

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Frontend** | Next.js 14 (App Router), React 18, TypeScript |
| **Styling** | Tailwind CSS, shadcn/ui components |
| **State Management** | Zustand (global client state), React Query (server-side caching) |
| **Form Validation** | React Hook Form + Zod |
| **Authentication** | NextAuth.js (Credentials & Social OAuth providers) |
| **Database ORM** | Prisma ORM |
| **Database Hosting** | Supabase (PostgreSQL with PgBouncer connection pooling) |
| **Deployment** | Netlify (Serverless functions) |

---

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router & Routes
│   ├── (auth)/            # Authentication (login, register, reset-password)
│   ├── (main)/            # Main student portals & order flows
│   ├── merchant/          # Merchant vendor dashboard
│   ├── driver/            # Driver/Hustler dashboard & order board
│   └── api/               # Serverless API endpoints
├── components/            # Reusable UI & shadcn/ui atoms
├── lib/                   # Database clients & authentication utilities
├── hooks/                 # Custom React query & action hooks
├── store/                 # Zustand global stores
└── types/                 # TypeScript type interfaces
```

---

## 📱 Feature Matrix

### 👤 Customer App
*   Email / Google Login & OTP registration verification.
*   Localized merchant directory browsing and search.
*   Multi-cart ordering with real-time tracking timeline.
*   Live chat room connecting customers, merchants, and Hustlers.
*   Voucher codes checkout settlement.

### 🏪 Merchant Portal
*   Product menu management (CRUD items, prices, status).
*   Active incoming orders dashboard.
*   Store settings and business schedule toggle.

### 🛵 Driver (Hustler) Portal
*   Online/Offline driver status toggle.
*   Interactive job board displaying active delivery orders.
*   Earnings statistics ledger & route information.

---

## 🌐 API Reference

### Auth
*   `POST /api/auth/register` - Create user profile
*   `POST /api/auth/login` - Authenticate sessions
*   `POST /api/auth/verify-otp` - Verify signup OTP

### Orders
*   `GET /api/orders` - Fetch orders
*   `POST /api/orders` - Place new order
*   `PATCH /api/orders/[id]/status` - Update delivery steps

### Drivers & Payments
*   `GET /api/drivers/available` - Find open couriers
*   `POST /api/payments/create` - Initiate transaction gateway checkout

---

## 💻 Getting Started

### Prerequisites
*   Node.js (v18+)
*   pnpm (recommended) or npm
*   PostgreSQL database (with pooler enabled)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/NicholasDarren/SatSet.git
    cd SatSet
    ```

2.  **Install dependencies:**
    ```bash
    pnpm install
    ```

3.  **Setup environment variables:**
    Copy `.env.example` to `.env` and fill in your connection variables:
    ```env
    DATABASE_URL="postgresql://...pooler..."
    DIRECT_URL="postgresql://...direct..."
    NEXTAUTH_SECRET="your-secret-key"
    ```

4.  **Setup Prisma client & schema push:**
    ```bash
    pnpm db:generate
    pnpm db:push
    ```

5.  **Run the local development server:**
    ```bash
    pnpm dev
    ```
    Open your browser and navigate to `http://localhost:3000`.

---

## 📋 License

This project is private and confidential. Created for class and exhibition showcase.