# SATSET - Aplikasi Jasa Antar Multi-Layanan

## Concept & Vision

**SATSET** adalah aplikasi all-in-one untuk jasa antar yang mencakup tiga kategori utama:
1. **Food Delivery** - Antar makanan dari restoran ke pelanggan
2. **Goods Delivery** - Antar paket dan barang antar lokasi
3. **Print Delivery** - Jasa antar dokumen dan hasil print

Visi SATSET adalah menjadi solusi transportasi lokal yang cepat, terpercaya, dan terjangkau - memberikan kemudahan akses ke berbagai layanan antar dalam satu platform. UX dirancang untuk kesederhanaan maksimal dengan alur Order → Track → Complete yang intuitif.

---

## Design Language

### Color Palette

| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| Primary | Orange | `#FF6B00` | CTA buttons, active states, brand identity |
| Secondary | Dark Gray | `#2D3436` | Text, headers, navigation |
| Accent | Teal Green | `#00D9A5` | Success states, online indicators, highlights |
| Background | Off White | `#FAFAFA` | Page backgrounds |
| Surface | White | `#FFFFFF` | Cards, modals, inputs |
| Text Primary | Charcoal | `#2D3436` | Main text |
| Text Secondary | Gray | `#636E72` | Captions, hints |
| Error | Red | `#E74C3C` | Error states, warnings |
| Border | Light Gray | `#DFE6E9` | Borders, dividers |

### Typography

| Element | Font | Size | Weight |
|---------|------|------|--------|
| H1 | Inter | 28px | 700 (Bold) |
| H2 | Inter | 24px | 600 (SemiBold) |
| H3 | Inter | 20px | 600 (SemiBold) |
| Body | Inter | 16px | 400 (Regular) |
| Body Small | Inter | 14px | 400 (Regular) |
| Caption | Inter | 12px | 400 (Regular) |
| Button | Inter | 16px | 600 (SemiBold) |

### Spacing System

- Base unit: 4px
- Common spacings: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64px
- Border radius: 8px (cards), 12px (buttons), 16px (modals)
- Shadow: `0 2px 8px rgba(0,0,0,0.08)` (cards), `0 4px 16px rgba(0,0,0,0.12)` (modals)

### Motion Philosophy

- Transitions: 200ms ease-out untuk hover states
- Page transitions: 300ms fade dengan slide
- Loading states: Skeleton shimmer animation
- Micro-interactions: Scale 0.98 pada tap, bounce pada success

---

## Layout & Structure

### App Shell

```
┌─────────────────────────────────────┐
│           Status Bar                │
├─────────────────────────────────────┤
│           Header (64px)            │
│   Logo    │    Search    │   Menu   │
├─────────────────────────────────────┤
│                                     │
│                                     │
│          Content Area              │
│          (Scrollable)              │
│                                     │
│                                     │
├─────────────────────────────────────┤
│        Bottom Navigation           │
│  Home │ Order │ Track │ Chat │ Mine │
└─────────────────────────────────────┘
```

### Responsive Breakpoints

- Mobile: 375px - 428px (primary target)
- Tablet: 768px - 1024px
- Desktop: 1280px+

---

## Features & Interactions

### 1. Authentication Flow

**Login Page**
- Input: Email/Phone + Password
- Social Login: Google, Apple
- "Forgot Password" link → reset flow
- Validation: Real-time field validation dengan error messages
- Error State: Toast notification untuk failed attempts
- Success: Redirect ke Home

**Register Page**
- Input: Name, Email/Phone, Password, Confirm Password
- Role Selection: Customer / Merchant / Driver
- Terms acceptance checkbox (required)
- Verification: OTP sent ke email/phone

**Forgot Password**
- Input: Email/Phone
- OTP verification step
- New password input
- Success redirect ke Login

### 2. Home Page (Customer)

**Hero Section**
- Greeting message dengan user name
- Quick action buttons: Order Food, Send Package, Print

**Service Categories**
- Horizontal scroll cards untuk: Food, Package, Document, Mart
- Each card: Icon + Title + Estimated time

**Promo Banner**
- Carousel dengan auto-play (5s interval)
- Manual swipe navigation

**Popular Merchants**
- Vertical list dengan: Image, Name, Rating, Distance, Min order
- Tap → Merchant detail

**Recent Orders**
- Quick access ke ongoing orders
- Status badge (Preparing, On the way, Delivered)

### 3. Order Flow

**Step 1: Select Service**
- Choose category: Food / Package / Print
- Category-specific options展开

**Step 2: Merchant/Item Selection**
- Search or browse merchants
- Menu/items list dengan pricing
- Add to cart dengan quantity selector

**Step 3: Order Details**
- Delivery address (map picker atau manual input)
- Delivery time: Now / Schedule
- Special instructions text area
- Driver selection (express/scheduled)

**Step 4: Payment**
- Payment method selection
- Wallet balance display
- Coupon/voucher input
- Price breakdown: Items, Delivery fee, Service fee, Discount, Total

**Step 5: Confirmation**
- Order summary
- ETA calculation
- Driver assignment notification

### 4. Order Tracking

**Real-time Tracking Map**
- Driver location live update (30s interval)
- Route visualization dengan ETAs
- Driver info card: Photo, Name, Rating, Vehicle

**Status Timeline**
- Order confirmed → Preparing → Picked up → On the way → Arriving → Delivered
- Each step: Icon + Time + Description

**Actions**
- Call driver button
- Chat with driver
- Cancel order (if allowed)
- Report issue

**Live Updates**
- Push notifications untuk setiap status change
- In-app banner untuk critical updates

### 5. Order History

**Tabs**
- Ongoing / Completed / Cancelled

**Order Card**
- Merchant/Service info
- Order date & time
- Total amount
- Status badge
- Re-order button
- Track button (for ongoing)

**Filter & Search**
- Date range filter
- Status filter
- Search by order ID or merchant name

### 6. Chat Feature

**Chat List**
- Conversations dengan: Driver, Merchant, Support
- Unread badge dengan count
- Last message preview
- Timestamp

**Chat Room**
- Message bubbles (sent/received)
- Time stamps
- Delivery status (sent/delivered/read)
- Quick replies
- Attachment support (image/document)
- Voice message (future)

### 7. Profile Page

**User Info Section**
- Avatar, Name, Phone, Email
- Edit profile button

**Menu Items**
- My Addresses
- Payment Methods
- My Coupons
- My Reviews
- Settings
- Help & Support
- Sign Out

### 8. Merchant Portal

**Merchant List**
- Registered merchants
- Status (Open/Closed)
- Quick actions

**Merchant Detail**
- Merchant info: Name, address, hours, rating
- Menu management
- Order management
- Analytics dashboard

### 9. Driver Portal

**Driver Dashboard**
- Today's earnings
- Completed deliveries
- Rating
- Online/Offline toggle

**Driver Orders**
- Available orders list
- Order details
- Accept/Decline actions
- Navigation to pickup/delivery location

**Driver Performance**
- Delivery stats
- Earnings history
- Acceptance rate

---

## Component Inventory

### UI Components (Shadcn-based)

| Component | States | Description |
|-----------|--------|-------------|
| Button | default, hover, active, disabled, loading | Primary/Secondary/Ghost variants |
| Input | default, focus, error, disabled | With label, helper text, error message |
| Select | default, open, selected, disabled | Single/Multi select |
| Card | default, hover, selected | For merchant/order cards |
| Badge | info, success, warning, error | Status indicators |
| Avatar | default, with notification | User/driver avatars |
| BottomSheet | open, closed | Mobile bottom sheet modal |
| Modal | open, closed | Confirmation dialogs |
| Toast | success, error, info, warning | Notifications |
| Skeleton | loading | Placeholder for async content |
| Map | loading, loaded, error | Location map component |
| Rating | display, interactive | Star rating component |
| Progress | determinate, indeterminate | Progress bars |
| Tab | active, inactive | Tab navigation |
| Chip | selected, unselected | Filter chips |
| Divider | horizontal, vertical | Content separators |

### Feature Components

| Component | Description |
|-----------|-------------|
| ServiceCard | Service category selection card |
| MerchantCard | Merchant listing card |
| MenuItemCard | Menu item with add-to-cart |
| OrderStatusTimeline | Order tracking timeline |
| DriverInfoCard | Driver details with actions |
| ChatBubble | Message bubble component |
| AddressPicker | Location selection with map |
| PaymentMethodCard | Payment method selection |
| PriceBreakdown | Order price details |
| CouponInput | Voucher/coupon code input |

---

## Technical Approach

### Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **State Management**: Zustand (global), React Query (server state)
- **Forms**: React Hook Form + Zod validation
- **Backend**: Next.js API Routes (serverless)
- **Database**: PostgreSQL via Prisma ORM
- **Auth**: NextAuth.js with credentials + social providers

### Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth routes (login, register, forgot-password)
│   ├── (main)/            # Main app routes (home, order, tracking, etc.)
│   ├── merchant/          # Merchant portal
│   ├── driver/            # Driver portal
│   └── api/              # API routes
├── components/
│   ├── ui/                # Shadcn/ui components
│   ├── layout/            # Layout components (Header, BottomNav, etc.)
│   └── features/          # Feature-specific components
├── lib/
│   ├── db.ts             # Prisma client
│   ├── auth.ts           # Auth utilities
│   └── utils.ts          # Helper functions
├── hooks/                 # Custom React hooks
├── types/                 # TypeScript type definitions
└── store/                 # Zustand stores
```

### Data Model (Prisma Schema)

**Core Entities**:
- User (customer, merchant, driver roles)
- Merchant (restaurant, store, printing service)
- MenuItem (products offered by merchants)
- Order (customer orders with status tracking)
- OrderItem (individual items in an order)
- Driver (delivery driver profile)
- Delivery (delivery assignment and tracking)
- Chat (messages between users)
- Address (user delivery addresses)
- Payment (payment methods and transactions)

### API Endpoints

**Auth**
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/forgot-password
- POST /api/auth/reset-password
- POST /api/auth/verify-otp

**Orders**
- GET /api/orders
- POST /api/orders
- GET /api/orders/[id]
- PATCH /api/orders/[id]
- DELETE /api/orders/[id]
- PATCH /api/orders/[id]/status

**Merchants**
- GET /api/merchants
- GET /api/merchants/[id]
- PATCH /api/merchants/[id]

**Drivers**
- GET /api/drivers/available
- PATCH /api/drivers/[id]/status
- GET /api/drivers/orders

**Payments**
- POST /api/payments/create
- POST /api/payments/confirm
- GET /api/payments/methods

### State Management

**Zustand Stores**:
- `useAuthStore` - User authentication state
- `useOrderStore` - Current order/session state
- `useCartStore` - Shopping cart state
- `useLocationStore` - User location state

**React Query**:
- All server data fetching via React Query hooks
- Optimistic updates for better UX
- Background refetching for fresh data

### Authentication Flow

1. User registers/logs in
2. JWT token issued
3. Token stored in httpOnly cookie
4. Auth state managed via Zustand
5. Protected routes check auth state
6. API routes validate token

---

## Technical Specifications

### Environment Variables

```env
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=...
NEXTAUTH_URL=http://localhost:3000
```

### Performance Targets

- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Lighthouse Score: > 90

### Security

- HTTPS only
- Input sanitization
- Rate limiting on API
- CSRF protection via NextAuth