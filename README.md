# GMD Digital Systems — Frontend

React 18 + Vite + TypeScript + Tailwind CSS  
Bilingual (FR/EN) · Offline-ready · Backend-ready

---

## Stack

| Tech | Version | Role |
|------|---------|------|
| React | 18 | UI |
| Vite | 5 | Build tool |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 3 | Styling |
| React Router | 6 | Navigation |
| Zustand | 4 | State management (auth, toasts) |
| TanStack Query | 5 | Server state / caching |
| Axios | 1 | HTTP client |
| React Hook Form | 7 | Forms |

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy env file
cp .env.example .env

# 3. Start dev server (port 3000)
npm run dev
```

### Demo accounts
| Email | Password | Role |
|-------|----------|------|
| admin@gmd.com | admin123 | GMD_SUPER_ADMIN |
| support@gmd.com | support123 | GMD_SUPPORT |
| finance@gmd.com | finance123 | GMD_FINANCE |

---

## Project Structure

```
src/
├── api/
│   ├── client.ts        # Axios instance + interceptors
│   ├── auth.ts          # Auth API calls
│   ├── clients.ts       # Clients API calls
│   ├── tickets.ts       # Tickets API calls
│   ├── dashboard.ts     # KPIs, commissions, team, audit
│   └── mock.ts          # Demo data (replace with real API)
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── PublicLayout.tsx
│   │   └── ProtectedRoute.tsx
│   ├── ui/
│   │   ├── Badge.tsx
│   │   ├── Drawer.tsx
│   │   ├── Form.tsx
│   │   ├── Logo.tsx
│   │   ├── Modal.tsx
│   │   ├── Toast.tsx
│   │   └── WhatsAppFloat.tsx
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── ServicesPage.tsx
│   │   ├── ProductPage.tsx       # EDUKIRA + STAFFONE
│   │   ├── AboutContactPage.tsx  # About + Contact
│   │   └── LoginPage.tsx
│   └── dashboard/
│       ├── DashboardPage.tsx
│       ├── ContactForm.tsx
│       └── tabs/
│           ├── OverviewTab.tsx
│           ├── ClientsTab.tsx
│           ├── CommissionsTab.tsx
│           ├── SupportTab.tsx
│           └── TeamTab.tsx
│
├── context/
│   └── LangContext.tsx   # FR/EN bilingual context
│
├── store/
│   ├── authStore.ts      # Zustand auth store (persisted)
│   └── toastStore.ts     # Zustand toast store
│
├── types/
│   └── index.ts          # All TypeScript types
│
└── utils/
    └── helpers.ts         # cn(), formatCurrency(), constants
```

---

## Connecting to the Backend

### 1. Set the API URL
In `.env`:
```env
VITE_API_URL=https://api.gmddigitalsystems.com
# or leave blank to use the Vite proxy (localhost:8080)
```

### 2. Replace mock data with real API calls

Each tab has a comment `// TODO: replace with → api.xxx()`.  
Example for `OverviewTab.tsx`:
```tsx
// Before (mock):
const kpis = MOCK_KPIS

// After (react-query):
const { data: kpis } = useQuery({
  queryKey: ['dashboard-kpis'],
  queryFn: dashboardApi.kpis,
})
```

### 3. Auth flow
`LoginPage.tsx` currently validates against `DEMO_ACCOUNTS`.  
Replace with:
```tsx
const result = await authApi.login({ email, password })
setAuth(result.user, result.token)
```

### Expected backend endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /auth/login | Login → { token, user } |
| GET | /auth/me | Current user |
| GET | /clients?product=EDUKIRA | Client list |
| POST | /clients/:id/access | Audited access |
| GET | /tickets | Ticket list |
| POST | /tickets | Create ticket |
| PATCH | /tickets/:id/status | Update status |
| POST | /tickets/:id/actions | Execute action |
| GET | /commissions | Commission list |
| GET | /commissions/summary | Summary KPIs |
| GET | /audit?limit=50 | Audit log |
| GET | /team | Team list |
| POST | /team | Add member |
| PATCH | /team/:id | Update member |
| DELETE | /team/:id | Remove member |
| GET | /dashboard/kpis | Dashboard KPIs |

---

## Build for Production

```bash
npm run build
# Output in /dist — serve with any static host or nginx
```

---

## Role-based Access

| Tab | SUPER_ADMIN | SUPPORT | FINANCE |
|-----|:-----------:|:-------:|:-------:|
| Vue d'ensemble | ✓ | ✓ | ✓ |
| Clients EDUKIRA | ✓ | ✓ | — |
| Clients STAFFONE | ✓ | ✓ | — |
| Commissions | ✓ | — | ✓ |
| Support & Audit | ✓ | ✓ | — |
| Équipe GMD | ✓ | — | — |

---

## PWA — Progressive Web App

The app is fully PWA-ready with `vite-plugin-pwa`.

### Features
- **Installable** — "Add to home screen" prompt on mobile after 30s
- **Offline-first** — Service worker caches all assets + API responses
- **Auto-update** — Shows update banner when new version is deployed
- **Offline indicator** — Top banner when connection is lost, dismisses on reconnect

### Cache strategy
| Resource | Strategy | TTL |
|----------|----------|-----|
| `/api/*` | NetworkFirst | 24h |
| Google Fonts | StaleWhileRevalidate | 1 year |
| Images | CacheFirst | 30 days |
| App shell | Precache | Build hash |

### Icons (required before deploy)
Generate PNG icons from `favicon.svg`:
```bash
# Install ImageMagick first: brew install imagemagick
convert public/favicon.svg -resize 96x96   public/icons/pwa-96.png
convert public/favicon.svg -resize 192x192 public/icons/pwa-192.png
convert public/favicon.svg -resize 512x512 public/icons/pwa-512.png
```
Or use https://maskable.app/editor

### Test PWA in dev
In `vite.config.ts`, set `devOptions: { enabled: true }` temporarily.

---

## Scroll Animations

All public pages use `<Reveal>` — a zero-dependency scroll animation component.

### Usage
```tsx
import { Reveal } from '@/components/ui/Reveal'

// Single element
<Reveal variant="fade-up" delay={0}>
  <MyComponent />
</Reveal>

// Staggered grid
{items.map((item, i) => (
  <Reveal key={i} variant="fade-up" delay={i * 80}>
    <Card {...item} />
  </Reveal>
))}
```

### Variants
| Variant | Effect |
|---------|--------|
| `fade-up` | Slides up + fades in (default) |
| `fade-in` | Fades in only |
| `fade-left` | Slides from left |
| `fade-right` | Slides from right |
| `scale-up` | Scale 95%→100% + fade |
| `stagger` | Subtle upward slide |

### Accessibility
Respects `prefers-reduced-motion` — animations are disabled for users who prefer it.
